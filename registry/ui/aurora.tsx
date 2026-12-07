import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-aurora-a{0%,100%{transform:translate(-12%,-8%) scale(1)}50%{transform:translate(16%,12%) scale(1.3)}}
@keyframes dd-fx-aurora-b{0%,100%{transform:translate(12%,6%) scale(1.2)}50%{transform:translate(-14%,-10%) scale(.9)}}
@keyframes dd-fx-aurora-c{0%,100%{transform:translate(0,14%) scale(1)}50%{transform:translate(6%,-16%) scale(1.25)}}
@media (prefers-reduced-motion:reduce){.dd-fx-aurora i{animation:none!important}}`;

/** Slow moving blurred color that follows the active accent. Place it first inside a relative parent. */
export function Aurora({ intensity = 0.4, speed = 1, className }: { intensity?: number; speed?: number; className?: string }) {
  const blob = (name: string, color: string, pos: string, secs: number) => (
    <i className={cn("absolute size-[55%] rounded-full blur-3xl", pos)} style={{ background: color, opacity: intensity, animation: `dd-fx-aurora-${name} ${secs / speed}s ease-in-out infinite` }} />
  );
  return (
    <div data-slot="dd-aurora" aria-hidden="true" className={cn("dd-fx-aurora pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <style>{css}</style>
      {blob("a", "var(--dd-accent)", "left-[-5%] top-[-15%]", 18)}
      {blob("b", "var(--dd-accent-2)", "right-[-8%] top-[5%]", 22)}
      {blob("c", "color-mix(in srgb, var(--dd-accent) 55%, var(--dd-accent-2))", "bottom-[-25%] left-[25%]", 26)}
    </div>
  );
}
