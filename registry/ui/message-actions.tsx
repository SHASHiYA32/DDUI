"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export type Rating = "up" | "down" | null;
export interface MessageActionsProps {
  /** Text placed on the clipboard. Leave out to hide Copy. */
  copyText?: string;
  onRegenerate?: () => void;
  onRate?: (rating: Rating) => void;
  /** Switches between alternative answers. */
  versions?: { index: number; count: number; onChange: (index: number) => void };
  className?: string;
}

const paths = {
  copy: "M9 9h10v10H9zM5 15V5h10",
  done: "M5 12.5l4.5 4.5L19 7.5",
  again: "M20 11a8 8 0 10-2 6M20 5v6h-6",
  up: "M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3l-1 3h5c1.500 0 2.500 1.500 2 3l-2 6c-.500 1.500-1.500 2-3 2H7",
};

function Action({ label, icon, flip, pressed, onClick }: { label: string; icon: keyof typeof paths; flip?: boolean; pressed?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick}
      className={cn("grid size-8 cursor-pointer place-items-center rounded-[10px] text-dd-muted transition duration-200 ease-dd-spring hover:text-dd-accent-ink hover:shadow-dd-raised-sm active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink", pressed && "text-dd-accent-ink shadow-dd-inset hover:shadow-dd-inset")}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]", flip && "rotate-180")}><path d={paths[icon]} /></svg>
    </button>
  );
}

export function MessageActions({ copyText, onRegenerate, onRate, versions, className }: MessageActionsProps) {
  const [copied, setCopied] = React.useState(false);
  const [rating, setRating] = React.useState<Rating>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const rate = (r: Rating) => { const next = rating === r ? null : r; setRating(next); onRate?.(next); };
  return (
    <div data-slot="dd-message-actions" role="group" aria-label="Message actions" className={cn("flex flex-wrap items-center gap-1", className)}>
      {versions && versions.count > 1 && (
        <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold tabular-nums text-dd-muted">
          <button type="button" aria-label="Previous answer" disabled={versions.index <= 0} onClick={() => versions.onChange(versions.index - 1)} className="size-6 cursor-pointer rounded-md disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-dd-accent-ink">‹</button>
          {versions.index + 1}/{versions.count}
          <button type="button" aria-label="Next answer" disabled={versions.index >= versions.count - 1} onClick={() => versions.onChange(versions.index + 1)} className="size-6 cursor-pointer rounded-md disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-dd-accent-ink">›</button>
        </span>
      )}
      {copyText !== undefined && <Action label={copied ? "Copied" : "Copy"} icon={copied ? "done" : "copy"} onClick={async () => {
        try { await navigator.clipboard.writeText(copyText); } catch { return; }
        setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 1600);
      }} />}
      {onRegenerate && <Action label="Regenerate" icon="again" onClick={onRegenerate} />}
      {onRate && (<><Action label="Good answer" icon="up" pressed={rating === "up"} onClick={() => rate("up")} /><Action label="Bad answer" icon="up" flip pressed={rating === "down"} onClick={() => rate("down")} /></>)}
    </div>
  );
}
