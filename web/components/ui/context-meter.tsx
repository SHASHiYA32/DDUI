import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContextMeterProps {
  used: number;
  limit: number;
  variant?: "ring" | "bar";
  label?: string;
  /** Optional cost text, for example "$0.012". */
  cost?: string;
  className?: string;
}

const short = (n: number) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1000 ? `${+(n / 1000).toFixed(1)}k` : String(n));

/** How much of the model's context window is in use. */
export function ContextMeter({ used, limit, variant = "ring", label = "Context used", cost, className }: ContextMeterProps) {
  const percent = limit > 0 ? Math.min(100, Math.max(0, (used / limit) * 100)) : 0;
  const tone = percent >= 90 ? "text-dd-danger" : percent >= 70 ? "text-dd-warning" : "text-dd-accent-ink";
  const detail = `${short(used)} of ${short(limit)} tokens${cost ? `, ${cost}` : ""}`;
  const meter = { role: "meter", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(percent), "aria-valuetext": `${Math.round(percent)}%, ${detail}` } as const;
  if (variant === "bar") return (
    <div data-slot="dd-context-meter" className={cn("grid w-full gap-2 text-left text-dd-text", className)}>
      <div className="flex justify-between gap-3 text-xs font-semibold"><span>{label}</span><span className="tabular-nums text-dd-muted">{detail}</span></div>
      <div {...meter} className="h-3 rounded-full p-0.5 shadow-dd-inset"><span style={{ width: `${percent}%` }} className={cn("block h-full rounded-full bg-current transition-all duration-700 ease-dd-out", tone)} /></div>
    </div>
  );
  return (
    <div data-slot="dd-context-meter" title={detail} className={cn("inline-flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3.5 text-dd-text shadow-dd-raised-sm", className)}>
      <span {...meter} className="grid size-8 place-items-center">
        <svg aria-hidden="true" viewBox="0 0 36 36" className="size-7 -rotate-90 fill-none stroke-[5]">
          <circle cx="18" cy="18" r="14" className="stroke-dd-line" />
          <circle cx="18" cy="18" r="14" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - percent} className={cn("stroke-current transition-all duration-700 ease-dd-out", tone)} />
        </svg>
      </span>
      <span className="text-xs font-bold tabular-nums">{Math.round(percent)}%{cost && <span className="font-medium text-dd-muted"> {cost}</span>}</span>
    </div>
  );
}
