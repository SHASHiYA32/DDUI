import * as React from "react";
import { cn } from "@/lib/utils";

export interface AiLoaderProps { variant?: "dots" | "orb" | "bars"; label?: string; showLabel?: boolean; className?: string }

export function AiLoader({ variant = "dots", label = "Thinking", showLabel = true, className }: AiLoaderProps) {
  return (
    <span data-slot="dd-ai-loader" role="status" className={cn("inline-flex items-center gap-3 text-sm font-semibold text-dd-muted", className)}>
      {variant === "dots" && (
        <span aria-hidden="true" className="inline-flex gap-1.5 rounded-full px-3 py-2.5 shadow-dd-inset">
          {[0, 1, 2].map((i) => <i key={i} style={{ animationDelay: `${i * 120}ms` }} className="size-2 animate-bounce rounded-full bg-dd-accent" />)}
        </span>
      )}
      {variant === "orb" && (
        <span aria-hidden="true" className="relative grid size-10 place-items-center rounded-full shadow-dd-raised-sm">
          <i className="absolute size-5 animate-ping rounded-full bg-dd-accent opacity-30" />
          <i className="size-5 animate-dd-spin rounded-full bg-[conic-gradient(var(--dd-accent),var(--dd-accent-2),transparent,var(--dd-accent))]" />
        </span>
      )}
      {variant === "bars" && (
        <span aria-hidden="true" className="grid w-44 max-w-full gap-2">
          {["100%", "82%", "58%"].map((w) => (
            <i key={w} style={{ width: w }} className="relative block h-2.5 overflow-hidden rounded-full shadow-dd-inset after:absolute after:inset-0 after:animate-dd-sheen after:bg-linear-to-r after:from-transparent after:via-dd-accent/50 after:to-transparent" />
          ))}
        </span>
      )}
      <span className={cn(showLabel && variant !== "bars" ? "animate-pulse" : "sr-only")}>{label}</span>
    </span>
  );
}
