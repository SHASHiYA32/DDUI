"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface FreshnessProps {
  /** When the data was fetched. */
  updatedAt: Date | number;
  /** Age in seconds after which the data counts as stale. */
  maxAge: number;
  onRefresh?: () => void | Promise<unknown>;
  label?: string;
  className?: string;
}

const ago = (s: number) => (s < 5 ? "just now" : s < 60 ? `${s}s ago` : s < 3600 ? `${Math.floor(s / 60)}m ago` : s < 86400 ? `${Math.floor(s / 3600)}h ago` : `${Math.floor(s / 86400)}d ago`);

/** A ring that drains as data ages, so people can see when not to trust a number. */
export function Freshness({ updatedAt, maxAge, onRefresh, label = "Updated", className }: FreshnessProps) {
  const [now, setNow] = React.useState<number | null>(null);
  const [busy, setBusy] = React.useState(false);
  const then = +updatedAt;
  React.useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [then]);

  // Nothing about the clock is rendered on the server, so hydration always matches.
  const age = now === null ? 0 : Math.max(0, Math.floor((now - then) / 1000));
  const left = Math.max(0, 1 - age / maxAge);
  const stale = left === 0;
  const tone = stale ? "text-dd-danger" : left < 0.35 ? "text-dd-warning" : "text-dd-success";
  const refresh = async () => { setBusy(true); try { await onRefresh?.(); } finally { setBusy(false); setNow(Date.now()); } };
  const text = now === null ? label : `${label} ${ago(age)}`;

  return (
    <span data-slot="dd-freshness" data-stale={stale || undefined} className={cn("inline-flex max-w-full items-center gap-2.5 rounded-full bg-dd-bg py-1.5 pl-2 pr-1.5 text-xs font-bold text-dd-text shadow-dd-raised-sm", !onRefresh && "pr-4", className)}>
      <svg aria-hidden="true" viewBox="0 0 36 36" className={cn("size-6 shrink-0 -rotate-90 fill-none stroke-[6]", tone)}>
        <circle cx="18" cy="18" r="14" className="stroke-dd-line" />
        <circle cx="18" cy="18" r="14" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - left * 100} className="stroke-current transition-[stroke-dashoffset] duration-1000 ease-linear" />
      </svg>
      <span className="min-w-0 truncate tabular-nums">{text}</span>
      <span role="status" className={stale ? "shrink-0 text-dd-danger" : "sr-only"}>{stale ? "Stale" : ""}</span>
      {onRefresh && (
        <button type="button" aria-label="Refresh" disabled={busy} onClick={refresh} className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-base shadow-dd-raised-sm active:shadow-dd-inset disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink"><span aria-hidden="true" className={cn("leading-none", busy && "animate-dd-spin")}>↻</span></button>
      )}
    </span>
  );
}
