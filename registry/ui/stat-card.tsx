"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: number;
  format?: (value: number) => string;
  /** Change in percent. Positive shows as a rise. */
  change?: number;
  /** Values for the trend line. */
  trend?: number[];
  className?: string;
}

const whole = (v: number) => Math.round(v).toLocaleString("en-US");

export function StatCard({ label, value, format = whole, change, trend, className }: StatCardProps) {
  const [shown, setShown] = React.useState(value);
  const from = React.useRef(0);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { from.current = value; setShown(value); return; }
    const begin = from.current;
    let frame = 0, start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / 900);
      from.current = begin + (value - begin) * (1 - Math.pow(1 - t, 4));
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  let line = "";
  if (trend && trend.length > 1) {
    const lo = Math.min(...trend), span = Math.max(...trend) - lo || 1;
    line = trend.map((v, i) => `${i ? "L" : "M"}${((i / (trend.length - 1)) * 100).toFixed(1)} ${(30 - ((v - lo) / span) * 26).toFixed(1)}`).join("");
  }

  return (
    <div data-slot="dd-stat-card" className={cn("relative grid w-full grid-cols-[1fr_auto] items-baseline gap-x-2.5 gap-y-1.5 rounded-[22px] bg-dd-bg p-5 text-left text-dd-text shadow-dd-raised transition-transform duration-300 ease-dd-out hover:-translate-y-0.5", className)}>
      <span className="col-span-full text-[13px] font-semibold text-dd-muted">{label}</span>
      <strong className="text-3xl leading-tight tracking-tight tabular-nums"><span aria-hidden="true">{format(shown)}</span><span className="sr-only">{format(value)}</span></strong>
      {change !== undefined && <span className={cn("text-xs font-bold text-dd-success", change < 0 && "text-dd-danger")}>{change < 0 ? "▼" : "▲"} {Math.abs(change)}%<span className="sr-only">{change < 0 ? " down" : " up"}</span></span>}
      {line && (
        <svg aria-hidden="true" viewBox="0 0 100 34" preserveAspectRatio="none" className="col-span-full mt-2 h-[42px] w-full animate-dd-reveal overflow-visible fill-none stroke-dd-accent-ink stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]">
          <path d={line} vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </div>
  );
}
