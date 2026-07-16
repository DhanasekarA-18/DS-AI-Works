import { ArrowRight, Mail, MessageCircle, MessageSquare, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const FALLBACK_STEPS = [
  { label: "WhatsApp", icon: MessageCircle, color: "bg-emerald-500" },
  { label: "SMS", icon: MessageSquare, color: "bg-blue-500" },
  { label: "Email", icon: Mail, color: "bg-indigo-500" },
  { label: "Voice Call", icon: Phone, color: "bg-purple-500" },
];

export function MessagingFlow({ className }: { className?: string }) {
  return (
    <div className={cn("", className)}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Automatic delivery fallback
      </p>
      <div className="flex flex-wrap items-center gap-2" role="list" aria-label="Message delivery fallback order">
        {FALLBACK_STEPS.map((step, index) => (
          <div key={step.label} className="flex items-center gap-2" role="listitem">
            <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5">
              <span className={cn("flex h-5 w-5 items-center justify-center rounded-full text-white", step.color)}>
                <step.icon className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-foreground">{step.label}</span>
            </div>
            {index < FALLBACK_STEPS.length - 1 ? (
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        If a channel fails to deliver, the message automatically escalates to the next channel —
        ensuring every message reaches its destination.
      </p>
    </div>
  );
}
