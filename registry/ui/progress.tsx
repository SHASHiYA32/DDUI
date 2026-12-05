import * as React from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps { label: string; value?: number; className?: string }
const limit = (v: number) => Math.min(100, Math.max(0, v));

/** Leave value out for an indeterminate bar. */
export function Progress({ label, value, className }: ProgressProps) {
  const v = value === undefined ? undefined : limit(value);
  return (
    <div data-slot="dd-progress" className={cn("grid w-full gap-2.5 text-dd-text", className)}>
      <div className="flex justify-between text-sm font-semibold tabular-nums"><span>{label}</span>{v !== undefined && <span>{Math.round(v)}%</span>}</div>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className="h-4 overflow-hidden rounded-full p-1 shadow-dd-inset">
        <span style={v === undefined ? undefined : { width: `${v}%` }}
          className={cn("relative block h-full overflow-hidden rounded-full bg-[image:var(--dd-fill)] transition-[width] duration-700 ease-dd-out after:absolute after:inset-0 after:animate-dd-sheen after:bg-linear-to-r after:from-transparent after:via-white/55 after:to-transparent", v === undefined && "w-[38%] animate-dd-busy")} />
      </div>
    </div>
  );
}

export function ProgressRing({ label, value, size = 110, className }: ProgressProps & { value: number; size?: number }) {
  const v = limit(value);
  return (
    <div data-slot="dd-progress-ring" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} style={{ width: size, height: size }}
      className={cn("relative grid place-items-center rounded-full text-dd-text shadow-dd-raised", className)}>
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90 fill-none stroke-[9]">
        <circle cx="50" cy="50" r="38" className="stroke-dd-line" />
        <circle cx="50" cy="50" r="38" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - v} className="stroke-dd-accent transition-[stroke-dashoffset] duration-700 ease-dd-out [stroke-linecap:round]" />
      </svg>
      <strong className="text-lg tabular-nums">{Math.round(v)}%</strong>
    </div>
  );
}
