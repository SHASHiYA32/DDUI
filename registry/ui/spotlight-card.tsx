"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> { size?: number }

/** A card with a soft light that follows the pointer. */
export function SpotlightCard({ size = 340, className, children, ...props }: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} data-slot="dd-spotlight-card" {...props}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        ref.current?.style.setProperty("--dd-x", `${e.clientX - box.left}px`);
        ref.current?.style.setProperty("--dd-y", `${e.clientY - box.top}px`);
        props.onPointerMove?.(e);
      }}
      className={cn("group relative overflow-hidden rounded-3xl bg-dd-bg text-dd-text shadow-dd-raised", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(${size}px circle at var(--dd-x, 50%) var(--dd-y, 50%), color-mix(in srgb, var(--dd-accent) 24%, transparent), transparent 70%)` }} />
      <div className="relative">{children}</div>
    </div>
  );
}
