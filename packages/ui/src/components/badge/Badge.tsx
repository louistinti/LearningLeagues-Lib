import React from "react";

export type BadgeTone = "neutral" | "accent" | "success" | "danger" | "warn";

export interface BadgeProps {
  tone?: BadgeTone;
  variant?: "outline" | "soft";
  children: React.ReactNode;
}

export function Badge({ tone = "neutral", variant = "outline", children }: BadgeProps) {
  return <span className={`ll-badge ll-badge--${variant} ll-badge--${tone}`}>{children}</span>;
}
