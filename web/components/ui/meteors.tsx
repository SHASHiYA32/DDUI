"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-meteor{0%{transform:rotate(215deg) translateX(0);opacity:1}70%{opacity:1}100%{transform:rotate(215deg) translateX(-560px);opacity:0}}
@media (prefers-reduced-motion:reduce){.dd-fx-meteors span{display:none}}`;

/** Shooting stars across the background. Place it inside a relative parent. */
export function Meteors({ count = 14, className }: { count?: number; className?: string }) {
  const [list, setList] = React.useState<{ left: number; delay: number; time: number }[]>([]);
  // Random values are made after mounting so the server and browser always agree.
  React.useEffect(() => setList(Array.from({ length: count }, () => ({ left: Math.random() * 100, delay: Math.random() * 6, time: 2.5 + Math.random() * 5 }))), [count]);
  return (
    <div data-slot="dd-meteors" aria-hidden="true" className={cn("dd-fx-meteors pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <style>{css}</style>
      {list.map((m, i) => (
        <span key={i} className="absolute top-0 size-0.5 rounded-full bg-dd-accent shadow-[0_0_8px_var(--dd-accent)]" style={{ left: `${m.left}%`, animation: `dd-fx-meteor ${m.time}s linear ${m.delay}s infinite` }}>
          <i className="absolute top-1/2 h-px w-14 -translate-y-1/2 bg-gradient-to-r from-dd-accent to-transparent" />
        </span>
      ))}
    </div>
  );
}
