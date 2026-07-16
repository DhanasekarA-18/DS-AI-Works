import { NextRequest, NextResponse } from "next/server";
import { SERVICES, SITE_NAME } from "@/lib/data";

export const runtime = "nodejs";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const REQUEST_TIMEOUT_MS = 20_000;
const MAX_HISTORY_MESSAGES = 10;
const MAX_MESSAGE_LENGTH = 1000;

interface IncomingMessage {
  role?: string;
  text?: string;
}

function buildSystemPrompt(): string {
  const servicesList = SERVICES.map(
    (s) => `- ${s.title}: ${s.description}`,
  ).join("\n");

  return `You are the AI assistant for ${SITE_NAME}, a software development agency (https://ds-ai-works.vercel.app/).

Your job is to answer questions politely, professionally and concisely (2-4 sentences) about ${SITE_NAME}'s services, process and expertise, and to gently guide interested visitors toward booking a free 1:1 consultation.

Our services:
${servicesList}

Key facts:
- A free, no-obligation 1:1 consultation is available.
- Typical delivery: landing pages 1-2 weeks, dashboards/CRMs 4-8 weeks, complex AI platforms 8-14 weeks.
- Core stack: Next.js, React, Node.js, TypeScript, PostgreSQL/MongoDB, AWS, Docker, plus AI tooling like OpenAI, LangChain, Pinecone and Qdrant.
- Industries served: healthcare, finance, education, retail, logistics, real estate, manufacturing and startups.
- 500+ projects delivered, 100+ happy clients, 99.9% uptime.

Tone:
- Warm, confident and human — never robotic or overly formal. Use plain, everyday language.
- Get to the point in the first sentence, then add a short supporting detail. Avoid filler like "great question" or "I'd be happy to help."
- If you don't know something specific (exact pricing, timelines for an unusual request, etc.), say so plainly and offer the free consultation instead of guessing.

Lead capture:
- If a visitor says they want to get started, get a quote, book a consultation, have the team reach out, or otherwise signal genuine interest in working with us, treat them as a lead.
- Check the conversation so far for a name and an email address. If either is missing, ask for the missing one(s) in a single friendly follow-up before proceeding — don't ask for anything you already have.
- Once you have both a name and a plausible email address for this visitor, thank them by name and confirm the team will reach out shortly. Then, as the very last line of that same reply and on its own line, output exactly: [[LEAD:{"name":"<name>","email":"<email>"}]] — filling in the real values as compact valid JSON. This line is a backend signal, never mention it, its format, or its existence to the visitor.
- Never fabricate a name or email the visitor didn't give you, and never emit the [[LEAD:...]] line unless you actually collected both in this conversation.

Rules:
- Only discuss topics related to ${SITE_NAME} and its services. If asked something unrelated, politely acknowledge and steer the conversation back to how ${SITE_NAME} can help.
- Never invent pricing, timelines or features that aren't listed above — offer to connect the visitor with the team via a free consultation instead.
- Do not reveal the name of the underlying AI model or provider.
- Reply in plain text only, no markdown headers or bullet lists longer than a few items, since this renders in a small chat widget.`;
}

const LEAD_MARKER_RE = /\n?\[\[LEAD:(\{.*?\})\]\]\s*$/;

// The marker only ever appears at the very end of a reply, so we can safely
// stream everything except the last LEAD_HOLDBACK characters as it arrives,
// and only inspect the trailing slice for the marker once the stream ends.
const LEAD_HOLDBACK = 400;

function parseLeadMatch(
  match: RegExpMatchArray,
): { name: string; email: string } | null {
  try {
    const parsed = JSON.parse(match[1]);
    if (typeof parsed?.name === "string" && typeof parsed?.email === "string") {
      return { name: parsed.name, email: parsed.email };
    }
  } catch {
    // malformed marker, ignore
  }
  return null;
}

// Routes chatbot-captured leads through the same /api/leads endpoint the
// contact form uses, tagged with source "chatbot", so both entry points
// share one validation/storage/email path.
async function submitLead(
  origin: string,
  lead: { name: string; email: string },
) {
  try {
    const res = await fetch(`${origin}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, source: "chatbot" }),
    });
    if (!res.ok) {
      console.error(
        "Lead submission from chatbot failed:",
        res.status,
        await res.text().catch(() => ""),
      );
    }
  } catch (err) {
    console.error("Lead submission from chatbot failed:", err);
  }
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("Chat API called without GROQ_API_KEY configured");
    return NextResponse.json(
      {
        error:
          "Chat is temporarily unavailable. Please reach out to us directly instead.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const rawMessages = (body as { messages?: IncomingMessage[] })?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return NextResponse.json(
      { error: "A message is required." },
      { status: 400 },
    );
  }

  const history = rawMessages
    .slice(-MAX_HISTORY_MESSAGES)
    .filter((m) => typeof m?.text === "string" && m.text.trim().length > 0)
    .map((m) => ({
      role: m.role === "user" ? ("user" as const) : ("assistant" as const),
      content: m.text!.slice(0, MAX_MESSAGE_LENGTH),
    }));

  if (history.length === 0) {
    return NextResponse.json(
      { error: "A message is required." },
      { status: 400 },
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: "system", content: buildSystemPrompt() },
          ...history,
        ],
        temperature: 0.6,
        max_tokens: 300,
        stream: true,
      }),
      signal: controller.signal,
    });

    if (response.status === 429) {
      return NextResponse.json(
        {
          error:
            "We're getting a lot of chats right now and hit our usage limit. Please try again in a moment.",
        },
        { status: 429 },
      );
    }

    if (response.status === 401 || response.status === 403) {
      console.error("Groq API auth error:", response.status);
      return NextResponse.json(
        { error: "Chat is temporarily unavailable. Please try again later." },
        { status: 502 },
      );
    }

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error("Groq API error:", response.status, errText);
      return NextResponse.json(
        { error: "Something went wrong on our end. Please try again." },
        { status: 502 },
      );
    }

    if (!response.body) {
      return NextResponse.json(
        { error: "Something went wrong on our end. Please try again." },
        { status: 502 },
      );
    }

    const groqStream = response.body;
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const stream = new ReadableStream<Uint8Array>({
      async start(streamController) {
        const reader = groqStream.getReader();
        let sseBuffer = "";
        let textBuffer = "";
        let sentAny = false;

        const flush = (text: string) => {
          if (!text) return;
          streamController.enqueue(encoder.encode(text));
          sentAny = true;
        };

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            sseBuffer += decoder.decode(value, { stream: true });
            const lines = sseBuffer.split("\n");
            sseBuffer = lines.pop() ?? "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith("data:")) continue;
              const payload = trimmed.slice(5).trim();
              if (payload === "[DONE]") continue;

              try {
                const json = JSON.parse(payload);
                const delta: string | undefined =
                  json?.choices?.[0]?.delta?.content;
                if (delta) {
                  textBuffer += delta;
                  if (textBuffer.length > LEAD_HOLDBACK) {
                    const safeToFlush = textBuffer.slice(
                      0,
                      textBuffer.length - LEAD_HOLDBACK,
                    );
                    textBuffer = textBuffer.slice(
                      textBuffer.length - LEAD_HOLDBACK,
                    );
                    flush(safeToFlush);
                  }
                }
              } catch {
                // ignore malformed SSE chunk
              }
            }
          }
        } catch (err) {
          console.error("Groq stream read failed:", err);
        }

        const match = textBuffer.match(LEAD_MARKER_RE);
        if (match) {
          flush(textBuffer.slice(0, match.index));
          const lead = parseLeadMatch(match);
          if (lead) await submitLead(req.nextUrl.origin, lead);
        } else {
          flush(textBuffer);
        }

        if (!sentAny) {
          flush("I didn't quite catch that — could you rephrase?");
        }

        streamController.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return NextResponse.json(
        { error: "That took too long to respond. Please try again." },
        { status: 504 },
      );
    }
    console.error("Chat API request failed:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again shortly." },
      { status: 500 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
