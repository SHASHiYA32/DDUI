import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-beam{to{offset-distance:100%}}
@media (prefers-reduced-motion:reduce){.dd-fx-beam{animation:none}}`;

export interface BorderBeamProps {
  /** Length of the light, in pixels. */
  size?: number;
  /** Seconds per lap. */
  duration?: number;
  delay?: number;
  from?: string;
  to?: string;
  width?: number;
  /** Must match the corner radius of the parent. */
  radius?: number;
  reverse?: boolean;
  className?: string;
}

/** A light that travels around the border of its parent. Give the parent position: relative. */
export function BorderBeam({ size = 90, duration = 7, delay = 0, from = "var(--dd-accent)", to = "var(--dd-accent-2)", width = 2, radius = 24, reverse, className }: BorderBeamProps) {
  const mask = "linear-gradient(transparent, transparent), linear-gradient(#000, #000)";
  return (
    <div data-slot="dd-border-beam" aria-hidden="true" className={cn("pointer-events-none absolute inset-0 rounded-[inherit]", className)}
      style={{ border: `${width}px solid transparent`, maskImage: mask, WebkitMaskImage: mask, maskClip: "padding-box, border-box", WebkitMaskClip: "padding-box, border-box", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}>
      <style>{css}</style>
      <div className="dd-fx-beam absolute aspect-square" style={{
        width: size, background: `linear-gradient(to left, ${from}, ${to}, transparent)`, offsetPath: `rect(0 auto auto 0 round ${radius}px)`, offsetAnchor: "90% 50%",
        animation: `dd-fx-beam ${duration}s linear ${-delay}s infinite${reverse ? " reverse" : ""}`,
      }} />
    </div>
  );
}
