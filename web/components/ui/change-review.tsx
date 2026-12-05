"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface Change {
  id: string;
  before: string;
  after: string;
  reason?: string;
}
export type Decision = "accepted" | "rejected";
export interface ChangeReviewProps {
  /** Plain strings stay as they are. Objects are proposed edits. */
  parts: (string | Change)[];
  /** Called after every decision with the resulting text. Undecided edits keep the original. */
  onChange?: (text: string, decisions: Record<string, Decision>) => void;
  title?: string;
  className?: string;
}

const result = (parts: (string | Change)[], d: Record<string, Decision>) =>
  parts
    .map((p) =>
      typeof p === "string" ? p : d[p.id] === "accepted" ? p.after : p.before
    )
    .join("");

/** Accept or reject an AI's edits one at a time, inside the text itself. */
export function ChangeReview({
  parts,
  onChange,
  title = "Suggested edits",
  className,
}: ChangeReviewProps) {
  const changes = parts.filter((p): p is Change => typeof p !== "string");
  const [decisions, setDecisions] = React.useState<Record<string, Decision>>({});
  const [active, setActive] = React.useState<string | null>(null);
  const open = changes.filter((c) => !decisions[c.id]);
  const selected = changes.find((c) => c.id === active) ?? open[0];

  React.useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const seen = new Set<string>();
    for (const c of changes) {
      if (seen.has(c.id)) {
        console.warn(
          `ChangeReview received duplicate change id "${c.id}". Every Change object must have a unique id.`
        );
      }
      seen.add(c.id);
    }
  }, [changes]);

  const commit = (next: Record<string, Decision>) => {
    setDecisions(next);
    setActive(null);
    onChange?.(result(parts, next), next);
  };
  const decide = (id: string, d: Decision) =>
    commit({ ...decisions, [id]: d });
  const all = (d: Decision) =>
    commit({
      ...decisions,
      ...Object.fromEntries(open.map((c) => [c.id, d])),
    });
  const button =
    "h-9 cursor-pointer rounded-xl px-3.5 text-[13px] font-bold shadow-dd-raised-sm active:shadow-dd-inset disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink";

  return (
    <div
      data-slot="dd-change-review"
      className={cn(
        "grid w-full grid-cols-[minmax(0,1fr)] gap-4 rounded-3xl bg-dd-bg p-4 text-left text-dd-text shadow-dd-raised",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className="text-sm">{title}</strong>
        <span
          role="status"
          className="text-xs font-bold tabular-nums text-dd-muted"
        >
          {open.length
            ? `${open.length} of ${changes.length} to review`
            : "All reviewed"}
        </span>
      </div>
      <p className="m-0 whitespace-pre-wrap break-words rounded-2xl p-4 text-sm leading-loose shadow-dd-inset">
        {parts.map((p, i) => {
          if (typeof p === "string") {
            return <React.Fragment key={`str-${i}`}>{p}</React.Fragment>;
          }
          const key = `change-${p.id}`;
          const d = decisions[p.id];
          if (d) {
            return (
              <span
                key={key}
                className={cn(
                  "rounded px-0.5",
                  d === "accepted" && "bg-dd-accent/15"
                )}
              >
                {d === "accepted" ? p.after : p.before}
              </span>
            );
          }
          return (
            <button
              type="button"
              key={key}
              onClick={() => setActive(p.id)}
              aria-pressed={selected?.id === p.id}
              className="inline cursor-pointer rounded-md px-1 text-left align-baseline aria-pressed:shadow-dd-raised-sm focus-visible:outline-2 focus-visible:outline-dd-accent-ink"
            >
              <span className="sr-only">Edit: replace </span>
              {p.before ? (
                <del className="text-dd-danger">{p.before}</del>
              ) : (
                <span className="sr-only">nothing</span>
              )}
              <span className="sr-only"> with</span>{" "}
              {p.after ? (
                <ins className="font-semibold text-dd-success no-underline">
                  {p.after}
                </ins>
              ) : (
                <span className="sr-only">nothing</span>
              )}
            </button>
          );
        })}
      </p>
      {selected && !decisions[selected.id] ? (
        <div
          key={`panel-${selected.id}`}
          className="flex animate-dd-panel flex-wrap items-center justify-between gap-3"
        >
          <span className="min-w-0 flex-1 basis-40 text-[13px] text-dd-muted">
            {selected.reason ?? "No reason given."}
          </span>
          <span className="flex gap-2.5">
            <button
              type="button"
              onClick={() => decide(selected.id, "rejected")}
              className={cn(button, "text-dd-muted")}
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => decide(selected.id, "accepted")}
              className={cn(
                button,
                "bg-[image:var(--dd-fill)] text-dd-on-accent"
              )}
            >
              Accept
            </button>
          </span>
        </div>
      ) : null}
      <div className="flex flex-wrap justify-end gap-2.5 border-t border-dd-line pt-3">
        <button
          type="button"
          onClick={() => commit({})}
          disabled={open.length === changes.length}
          className={cn(button, "mr-auto text-dd-muted")}
        >
          Start over
        </button>
        <button
          type="button"
          onClick={() => all("rejected")}
          disabled={!open.length}
          className={cn(button, "text-dd-muted")}
        >
          Reject rest
        </button>
        <button
          type="button"
          onClick={() => all("accepted")}
          disabled={!open.length}
          className={cn(button, "text-dd-accent-ink")}
        >
          Accept rest
        </button>
      </div>
    </div>
  );
}