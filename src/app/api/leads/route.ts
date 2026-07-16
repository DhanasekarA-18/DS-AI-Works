import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { sendLeadEmails } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { leadSchema } from "@/lib/validation/lead";

export const runtime = "nodejs";

const RATE_LIMIT = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60_000;

function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip, RATE_LIMIT, RATE_LIMIT_WINDOW_MS)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const lead = parsed.data;

  try {
    const db = await getDb();
    await db.collection("leads").insertOne({
      ...lead,
      ip,
      userAgent: req.headers.get("user-agent") ?? undefined,
      createdAt: new Date(),
    });
  } catch (err) {
    console.error("Failed to save lead to MongoDB:", err);
    return NextResponse.json(
      { error: "We couldn't save your request right now. Please try again shortly." },
      { status: 503 },
    );
  }

  try {
    await sendLeadEmails(lead);
  } catch (err) {
    // The lead is already saved — a mail outage shouldn't fail the request.
    console.error("Failed to send lead emails:", err);
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
