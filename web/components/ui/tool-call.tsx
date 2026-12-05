"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export type ToolStatus = "pending" | "approval" | "running" | "success" | "error" | "denied";
export interface ToolCallProps {
  name: string;
  status: ToolStatus;
  /** Arguments the model sent. */
  input?: unknown;
  /** What the tool returned. */
  output?: unknown;
  error?: string;
  onApprove?: () => void;
  onDeny?: () => void;
  defaultOpen?: boolean;
  className?: string;
}

const labels: Record<ToolStatus, string> = { pending: "Queued", approval: "Needs approval", running: "Running", success: "Done", error: "Failed", denied: "Denied" };
const colors: Record<ToolStatus, string> = { pending: "text-dd-muted", approval: "text-dd-warning", running: "text-dd-accent-ink", success: "text-dd-success", error: "text-dd-danger", denied: "text-dd-muted" };
const icons: Record<ToolStatus, string> = { pending: "…", approval: "!", running: "", success: "✓", error: "×", denied: "–" };

const show = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v, null, 2));

function Block({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
      <span className="text-xs font-bold text-dd-muted">{title}</span>
      <pre tabIndex={0} className="max-h-48 overflow-auto rounded-xl p-3 font-mono text-xs leading-relaxed shadow-dd-inset focus-visible:outline-2 focus-visible:outline-dd-accent-ink">{text}</pre>
    </div>
  );
}

/** Shows one tool or function call, with an optional human approval step. */
export function ToolCall({ name, status, input, output, error, onApprove, onDeny, defaultOpen = false, className }: ToolCallProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState(defaultOpen);
  const expanded = open || status === "approval";
  const button = "h-9 cursor-pointer rounded-xl px-4 text-[13px] font-bold shadow-dd-raised-sm active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink";
  return (
    <div data-slot="dd-tool-call" data-status={status} className={cn("w-full rounded-2xl bg-dd-bg text-left text-dd-text shadow-dd-raised-sm", status === "approval" && "ring-2 ring-dd-warning/60", className)}>
      <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
        <span aria-hidden="true" className={cn("grid size-8 shrink-0 place-items-center rounded-[10px] text-sm font-extrabold shadow-dd-inset", colors[status])}>
          {status === "running" ? <i className="size-4 animate-dd-spin rounded-full border-2 border-current border-r-transparent" /> : <span key={status} className="animate-dd-pop">{icons[status]}</span>}
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-[13px] font-semibold">{name}</span>
        <span role="status" className={cn("shrink-0 text-xs font-bold", colors[status])}>{labels[status]}</span>
      </button>
      <div id={id} className={cn("grid transition-[grid-template-rows,visibility] duration-350 ease-dd-out", expanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 px-3 pb-3">
            {input !== undefined && <Block title="Input" text={show(input)} />}
            {output !== undefined && <Block title="Output" text={show(output)} />}
            {error && <p role="alert" className="text-[13px] text-dd-danger">{error}</p>}
            {status === "approval" && (
              <div className="flex flex-wrap justify-end gap-3">
                <button type="button" onClick={onDeny} className={cn(button, "text-dd-muted")}>Deny</button>
                <button type="button" onClick={onApprove} className={cn(button, "bg-[image:var(--dd-fill)] text-dd-on-accent")}>Approve</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
