"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { CHAT_RECOMMENDED_QUESTIONS } from "@/lib/data";
import type { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

let messageId = 1;
const nextId = () => String(messageId++);

const REQUEST_TIMEOUT_MS = 25_000;
const MAX_MESSAGE_LENGTH = 500;

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-0.5">
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: dot * 0.15, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

const TYPEWRITER_SPEED_MS = 18;
const TYPEWRITER_CHARS_PER_TICK = 1;

// Reveals `text` a few characters at a time on a fixed interval, independent of
// how fast/chunky the network stream feeds new text in, so the reply always
// reads as a smooth type-on effect rather than jumping in bursts.
function useTypewriter(text: string, streaming: boolean | undefined) {
  const [shown, setShown] = useState(0);
  const latest = useRef({ text, streaming });
  latest.current = { text, streaming };

  useEffect(() => {
    const id = window.setInterval(() => {
      setShown((prev) => {
        const { text: currentText, streaming: currentStreaming } = latest.current;
        if (prev < currentText.length) return Math.min(prev + TYPEWRITER_CHARS_PER_TICK, currentText.length);
        if (!currentStreaming) window.clearInterval(id);
        return prev;
      });
    }, TYPEWRITER_SPEED_MS);
    return () => window.clearInterval(id);
  }, []);

  return shown;
}

function TypewriterText({ text, streaming }: { text: string; streaming?: boolean }) {
  const shown = useTypewriter(text, streaming);
  const isCatchingUp = shown < text.length;

  return (
    <>
      {text.slice(0, shown)}
      {streaming || isCatchingUp ? <span className="streaming-cursor" aria-hidden="true" /> : null}
    </>
  );
}

export function ChatWidget() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: nextId(), role: "bot", text: "Hi 👋 How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMessage: ChatMessage = { id: nextId(), role: "user", text: trimmed };
    const history = [...messages, userMessage].slice(-10);
    const botId = nextId();

    const updateBot = (updater: (prev: ChatMessage) => ChatMessage) =>
      setMessages((prev) => prev.map((m) => (m.id === botId ? updater(m) : m)));

    setMessages((prev) => [
      ...prev,
      userMessage,
      { id: botId, role: "bot", text: "", streaming: true },
    ]);
    setInput("");
    setIsTyping(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, text: m.text })),
        }),
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") ?? "";

      if (!res.ok || contentType.includes("application/json")) {
        const data = await res.json().catch(() => null);
        updateBot(() => ({
          id: botId,
          role: "bot",
          text: data?.error ?? "Something went wrong. Please try again.",
          status: "error",
        }));
        return;
      }

      if (!res.body) {
        updateBot(() => ({
          id: botId,
          role: "bot",
          text: "Something went wrong. Please try again.",
          status: "error",
        }));
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let received = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        received += decoder.decode(value, { stream: true });
        const streamedText = received;
        updateBot((prev) => ({ ...prev, text: streamedText }));
      }

      if (!received.trim()) {
        updateBot(() => ({
          id: botId,
          role: "bot",
          text: "I didn't quite catch that — could you rephrase?",
          status: "error",
        }));
      } else {
        updateBot((prev) => ({ ...prev, streaming: false }));
      }
    } catch (err) {
      const text =
        err instanceof DOMException && err.name === "AbortError"
          ? "That took a bit too long to respond. Please try again."
          : "I couldn't connect right now. Please check your connection and try again.";
      updateBot(() => ({ id: botId, role: "bot", text, status: "error" }));
    } finally {
      window.clearTimeout(timeoutId);
      setIsTyping(false);
      inputRef.current?.focus();
    }
  }

  return (
    <motion.div
      className="relative w-full max-w-md"
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="glow-border glass relative overflow-hidden rounded-3xl shadow-2xl shadow-brand-purple/10">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full gradient-bg text-white">
            <Bot className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-card bg-emerald-400" />
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">DS AI Assistant</p>
            <p className="flex items-center gap-1 text-xs text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online now
            </p>
          </div>
          <Sparkles className="ml-auto h-4 w-4 text-brand-purple" aria-hidden="true" />
        </div>

        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label="Chat conversation"
          className="no-scrollbar flex h-72 flex-col gap-3 overflow-y-auto px-5 py-4"
        >
          <AnimatePresence initial={false}>
            {messages.map((message) => {
              const isThinking = message.role === "bot" && message.streaming && message.text.length === 0;
              return (
                <motion.div
                  key={message.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={cn("flex items-end gap-2", message.role === "user" && "flex-row-reverse")}
                >
                  <div
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                      message.role === "bot" ? "gradient-bg text-white" : "bg-muted text-muted-foreground",
                    )}
                    aria-hidden="true"
                  >
                    {message.role === "bot" ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                  </div>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      message.role === "bot"
                        ? message.status === "error"
                          ? "rounded-bl-sm border border-red-400/30 bg-red-500/10 text-red-500"
                          : "rounded-bl-sm bg-muted text-foreground"
                        : "rounded-br-sm gradient-bg text-white",
                    )}
                  >
                    {isThinking ? (
                      <TypingDots />
                    ) : message.role === "bot" ? (
                      <TypewriterText text={message.text} streaming={message.streaming} />
                    ) : (
                      message.text
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {messages.length < 3 ? (
          <div className="flex flex-wrap gap-2 border-t border-border px-5 py-3">
            {CHAT_RECOMMENDED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => sendMessage(question)}
                disabled={isTyping}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-blue/50 hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
              >
                {question}
              </button>
            ))}
          </div>
        ) : null}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2 border-t border-border p-3"
        >
          <label htmlFor="hero-chat-input" className="sr-only">
            Type your message
          </label>
          <input
            id="hero-chat-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isTyping ? "Waiting for a reply…" : "Type your message…"}
            maxLength={MAX_MESSAGE_LENGTH}
            disabled={isTyping}
            className="h-10 flex-1 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full gradient-bg text-white transition-transform hover:scale-105 disabled:opacity-50"
            disabled={!input.trim() || isTyping}
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>

      <div
        className="absolute -bottom-6 -left-6 -z-10 h-40 w-40 rounded-full bg-brand-blue/30 blur-3xl animate-blob"
        aria-hidden="true"
      />
      <div
        className="absolute -right-8 -top-8 -z-10 h-40 w-40 rounded-full bg-brand-purple/30 blur-3xl animate-blob"
        style={{ animationDelay: "2s" }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
