"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-cell{0%,100%{opacity:0}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){.dd-fx-cell{animation:none!important;opacity:0}}`;
interface Cell { id: number; x: number; y: number; delay: number }

/** A fine grid with squares that glow on and off. Place it inside a relative parent. */
export function GridPattern({ size = 40, squares = 14, duration = 4, fade = true, className }: { size?: number; squares?: number; duration?: number; fade?: boolean; className?: string }) {
  const root = React.useRef<HTMLDivElement>(null);
  const [cells, setCells] = React.useState<Cell[]>([]);
  const dims = React.useRef({ cols: 0, rows: 0 });
  const pick = (id: number, delay = 0): Cell => ({ id, x: Math.floor(Math.random() * dims.current.cols), y: Math.floor(Math.random() * dims.current.rows), delay });

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      dims.current = { cols: Math.max(1, Math.floor(el.clientWidth / size)), rows: Math.max(1, Math.floor(el.clientHeight / size)) };
      setCells(Array.from({ length: squares }, (_, i) => pick(i, Math.random() * duration)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [size, squares, duration]);

  const lines = "linear-gradient(to right, var(--dd-line) 1px, transparent 1px), linear-gradient(to bottom, var(--dd-line) 1px, transparent 1px)";
  const edge = "radial-gradient(ellipse at center, #000 25%, transparent 75%)";
  return (
    <div ref={root} data-slot="dd-grid-pattern" aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ backgroundImage: lines, backgroundSize: `${size}px ${size}px`, ...(fade && { maskImage: edge, WebkitMaskImage: edge }) }}>
      <style>{css}</style>
      {cells.map((c) => (
        <i key={c.id} className="dd-fx-cell absolute opacity-0" onAnimationIteration={() => setCells((list) => list.map((x) => (x.id === c.id ? pick(c.id) : x)))}
          style={{ left: c.x * size + 1, top: c.y * size + 1, width: size - 1, height: size - 1, background: "color-mix(in srgb, var(--dd-accent) 22%, transparent)", animation: `dd-fx-cell ${duration}s ease-in-out ${c.delay}s infinite` }} />
      ))}
    </div>
  );
}
