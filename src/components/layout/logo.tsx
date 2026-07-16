import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-display font-bold", className)}>
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-lg gradient-bg text-sm font-extrabold text-white"
      >
        DS
      </span>
      <span className="text-lg leading-none tracking-tight">
        <span className="text-foreground">AI</span> <span className="gradient-text">Works</span>
      </span>
    </span>
  );
}
