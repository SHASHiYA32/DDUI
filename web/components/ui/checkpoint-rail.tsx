"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface Checkpoint { id: string; title: string; detail?: string; time?: string; /** Cannot be undone, such as a sent email. */ permanent?: boolean }
export interface CheckpointRailProps {
  /** Oldest first. */
  steps: Checkpoint[];
  /** The step the work is currently at. Defaults to the last one. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Runs before moving back. Return false to stay. */
  onRewind?: (target: Checkpoint, undone: Checkpoint[]) => boolean | void | Promise<boolean | void>;
  label?: string;
  className?: string;
}

/** A history of agent steps that can be previewed and rewound. */
export function CheckpointRail({ steps, value, defaultValue, onValueChange, onRewind, label = "History", className }: CheckpointRailProps) {
  const [current, setCurrent] = useControllable(value, defaultValue ?? steps[steps.length - 1]?.id ?? "", onValueChange);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const at = steps.findIndex((s) => s.id === current);
  const to = steps.findIndex((s) => s.id === preview);
  const back = to >= 0 && to < at;
  const undone = back ? steps.slice(to + 1, at + 1) : [];
  const stuck = undone.filter((s) => s.permanent);

  const go = async () => {
    if (to < 0) return;
    setBusy(true);
    try {
      if (back && (await onRewind?.(steps[to], undone)) === false) return;
      setCurrent(steps[to].id);
      setPreview(null);
    } finally { setBusy(false); }
  };
  const button = "h-9 cursor-pointer rounded-xl px-3.5 text-[13px] font-bold shadow-dd-raised-sm active:shadow-dd-inset disabled:cursor-wait disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink";

  return (
    <div data-slot="dd-checkpoint-rail" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3 text-left text-dd-text", className)}>
      <ol aria-label={label} className="m-0 grid list-none p-0">
        {steps.map((s, i) => {
          const undoing = back && i > to && i <= at;
          return (
            <li key={s.id} className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-3 pb-3 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden="true" className={cn("absolute bottom-0 left-[13px] top-8 w-0.5 rounded", i < at ? "bg-dd-accent" : "bg-dd-line")} />}
              <span aria-hidden="true" className={cn("mt-2 grid size-7 place-items-center rounded-full text-[11px] font-extrabold transition duration-300", i === at ? "bg-[image:var(--dd-fill)] text-dd-on-accent shadow-dd-glow" : i < at ? "text-dd-accent-ink shadow-dd-raised-sm" : "text-dd-muted shadow-dd-inset", undoing && "text-dd-warning")}>{undoing ? "↺" : s.permanent ? "◆" : i + 1}</span>
              <button type="button" aria-current={i === at ? "step" : undefined} aria-pressed={i === to} onClick={() => setPreview(i === at || i === to ? null : s.id)}
                className={cn("grid min-w-0 cursor-pointer gap-0.5 rounded-2xl px-3.5 py-2.5 text-left transition duration-200 hover:shadow-dd-raised-sm aria-pressed:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-dd-accent-ink", i > at && "text-dd-muted", undoing && "line-through decoration-dd-warning")}>
                <span className="flex justify-between gap-3 text-[13px] font-bold"><span className="min-w-0 break-words">{s.title}</span>{s.time && <span className="shrink-0 text-xs font-medium text-dd-muted">{s.time}</span>}</span>
                {(s.detail || s.permanent) && <span className="text-xs text-dd-muted">{s.detail}{s.permanent && <em className="not-italic text-dd-warning"> Permanent</em>}</span>}
              </button>
            </li>
          );
        })}
      </ol>
      {to >= 0 && to !== at && (
        <div role="status" className="grid animate-dd-panel gap-3 rounded-2xl p-4 text-[13px] shadow-dd-raised">
          <span>{back ? `Rewinding to "${steps[to].title}" undoes ${undone.length} ${undone.length === 1 ? "step" : "steps"}.` : `Move forward to "${steps[to].title}".`}
            {stuck.length > 0 && <strong className="mt-1 block text-dd-warning">{stuck.map((s) => s.title).join(", ")} cannot be reversed.</strong>}</span>
          <span className="flex justify-end gap-2.5">
            <button type="button" onClick={() => setPreview(null)} className={cn(button, "text-dd-muted")}>Cancel</button>
            <button type="button" disabled={busy} onClick={go} className={cn(button, "bg-[image:var(--dd-fill)] text-dd-on-accent")}>{busy ? "Working…" : back ? "Rewind here" : "Restore"}</button>
          </span>
        </div>
      )}
    </div>
  );
}
