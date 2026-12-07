import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-ripple{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(.9)}}
@media (prefers-reduced-motion:reduce){.dd-fx-ripple i{animation:none!important}}`;

/** Rings that breathe outward from the center. Place it inside a relative parent. */
export function Ripple({ rings = 5, size = 200, gap = 70, className }: { rings?: number; size?: number; gap?: number; className?: string }) {
  const edge = "radial-gradient(circle at center, #000 30%, transparent 85%)";
  return (
    <div data-slot="dd-ripple" aria-hidden="true" className={cn("dd-fx-ripple pointer-events-none absolute inset-0 overflow-hidden", className)} style={{ maskImage: edge, WebkitMaskImage: edge }}>
      <style>{css}</style>
      {Array.from({ length: rings }, (_, i) => (
        <i key={i} className="absolute left-1/2 top-1/2 rounded-full border border-dd-line" style={{ width: size + i * gap, height: size + i * gap, opacity: 1 - i / (rings + 1), background: "color-mix(in srgb, var(--dd-accent) 5%, transparent)", animation: `dd-fx-ripple 4s ease-in-out ${i * 0.15}s infinite` }} />
      ))}
    </div>
  );
}
