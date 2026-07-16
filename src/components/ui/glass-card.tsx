import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  glow = false,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass relative rounded-2xl p-6 shadow-sm",
        glow && "glow-border",
        className,
      )}
    >
      {children}
    </div>
  );
}
