import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-shimmer{from{background-position:120% 0}to{background-position:-120% 0}}
@keyframes dd-fx-flow{to{background-position:200% 0}}
@media (prefers-reduced-motion:reduce){.dd-fx-text{animation:none!important}}`;

export interface ShimmerTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** shimmer sweeps a highlight across muted text. gradient flows the accent colors. */
  variant?: "shimmer" | "gradient";
  duration?: number;
}

export function ShimmerText({ variant = "shimmer", duration = 2.6, className, style, children, ...props }: ShimmerTextProps) {
  const shimmer = variant === "shimmer";
  return (
    <span data-slot="dd-shimmer-text" {...props} className={cn("dd-fx-text inline-block bg-clip-text text-transparent [-webkit-background-clip:text]", className)}
      style={{
        backgroundImage: shimmer ? "linear-gradient(110deg, var(--dd-muted) 38%, var(--dd-text) 50%, var(--dd-muted) 62%)" : "linear-gradient(90deg, var(--dd-accent-ink), var(--dd-accent-2), var(--dd-accent-ink))",
        backgroundSize: shimmer ? "250% 100%" : "200% 100%",
        animation: shimmer ? `dd-fx-shimmer ${duration}s linear infinite` : `dd-fx-flow ${duration * 2}s linear infinite`, ...style,
      }}>
      <style>{css}</style>{children}
    </span>
  );
}
