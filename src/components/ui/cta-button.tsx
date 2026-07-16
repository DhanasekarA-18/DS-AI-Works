"use client";

import type { MouseEvent, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { trackCtaClick } from "@/lib/analytics";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface CtaButtonProps {
  href: string;
  ctaName: string;
  ctaLocation: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export function CtaButton({
  ctaName,
  ctaLocation,
  onClick,
  ...props
}: CtaButtonProps) {
  return (
    <Button
      {...props}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        trackCtaClick({ cta_name: ctaName, cta_location: ctaLocation });
        onClick?.(event);
      }}
    />
  );
}
