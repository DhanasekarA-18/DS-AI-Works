import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function Badge({
  children,
  icon: Icon,
  className,
}: {
  children: React.ReactNode;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      {Icon ? <Icon className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
