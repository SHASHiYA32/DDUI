"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./stat-card.css";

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
    <div className={cx("dd-stat", className)}>
      <span className="dd-stat__label">{label}</span>
      <strong><span aria-hidden="true">{format(shown)}</span><span className="dd-stat__sr">{format(value)}</span></strong>
      {change !== undefined && <span className="dd-stat__change" data-down={change < 0 || undefined}>{change < 0 ? "▼" : "▲"} {Math.abs(change)}%<span className="dd-stat__sr">{change < 0 ? " down" : " up"}</span></span>}
      {line && <svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><path d={line} pathLength="1" /></svg>}
    </div>
  );
}
