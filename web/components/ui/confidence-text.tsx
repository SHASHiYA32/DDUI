"use client";
import * as React from "react";
import { useOutside } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface Claim { text: string; /** 0 to 1. */ confidence: number; note?: string }
export interface ConfidenceTextProps {
  /** Plain strings are not rated. */
  parts: (string | Claim)[];
  /** Claims below this are marked for checking. */
  threshold?: number;
  onVerify?: (claim: Claim) => void;
  summary?: boolean;
  className?: string;
}

/** Marks the parts of an answer that deserve a second look. The scores come from you. */
export function ConfidenceText({ parts, threshold = 0.7, onVerify, summary = true, className }: ConfidenceTextProps) {
  const root = React.useRef<HTMLDivElement>(null);
  const [open, setOpen] = React.useState<number | null>(null);
  const [marks, setMarks] = React.useState(true);
  useOutside(root, open !== null, () => setOpen(null));
  const claims = parts.filter((p): p is Claim => typeof p !== "string");
  const doubtful = claims.filter((c) => c.confidence < threshold).length;
  const picked = open === null ? null : (parts[open] as Claim);
  const percent = (c: Claim) => Math.round(c.confidence * 100);
  const level = (c: Claim) => (c.confidence < threshold / 2 ? "danger" : c.confidence < threshold ? "warning" : "success");
  const color = { danger: "text-dd-danger decoration-dd-danger decoration-wavy", warning: "text-dd-warning decoration-dd-warning decoration-dotted", success: "text-dd-success" };

  return (
    <div ref={root} data-slot="dd-confidence-text" onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }} className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3 text-left text-dd-text", className)}>
      <p className="m-0 whitespace-pre-wrap break-words text-[15px] leading-loose">
        {parts.map((p, i) => typeof p === "string" ? <React.Fragment key={i}>{p}</React.Fragment> : (
          <button type="button" key={i} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} aria-label={`${p.text}, ${percent(p)}% confidence`}
            className={cn("inline cursor-pointer rounded px-0.5 text-left align-baseline aria-expanded:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-dd-accent-ink", marks && p.confidence < threshold && cn("underline decoration-2 underline-offset-4", color[level(p)]))}>{p.text}</button>
        ))}
      </p>
      {picked && (
        <div key={open} role="status" className="flex animate-dd-panel flex-wrap items-center gap-3 rounded-2xl p-3.5 text-[13px] shadow-dd-raised-sm">
          <strong className={cn("tabular-nums", color[level(picked)].split(" ")[0])}>{percent(picked)}%</strong>
          <span className="min-w-0 flex-1 basis-40 text-dd-muted">{picked.note ?? (picked.confidence < threshold ? "Check this before relying on it." : "No concerns noted.")}</span>
          {onVerify && <button type="button" onClick={() => onVerify(picked)} className="h-8 cursor-pointer rounded-[10px] px-3 text-xs font-bold text-dd-accent-ink shadow-dd-raised-sm active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-dd-accent-ink">Verify</button>}
        </div>
      )}
      {summary && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-dd-muted">
          <span>{doubtful ? `${doubtful} of ${claims.length} claims to check` : `All ${claims.length} claims look solid`}</span>
          <button type="button" aria-pressed={marks} onClick={() => setMarks(!marks)} className="cursor-pointer rounded-full px-3 py-1.5 font-bold shadow-dd-raised-sm aria-pressed:text-dd-accent-ink aria-pressed:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink">Highlights</button>
        </div>
      )}
    </div>
  );
}
