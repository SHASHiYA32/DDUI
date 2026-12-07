"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface NumberTickerProps {
  value: number;
  /** Starting number. */
  from?: number;
  decimals?: number;
  /** Milliseconds. */
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/** Counts up the first time it scrolls into view. */
export function NumberTicker({ value, from = 0, decimals = 0, duration = 1600, prefix = "", suffix = "", className }: NumberTickerProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [shown, setShown] = React.useState(from);
  const format = (n: number) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(value);
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setShown(from + (value - from) * (1 - Math.pow(1 - t, 4)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value, from, duration]);

  return (
    <span ref={ref} data-slot="dd-number-ticker" className={cn("tabular-nums", className)}>
      <span aria-hidden="true">{format(shown)}</span><span className="sr-only">{format(value)}</span>
    </span>
  );
}
