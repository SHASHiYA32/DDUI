"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface ReasoningProps {
  /** True while the model is still thinking: opens the panel and counts the time. */
  active?: boolean;
  /** Seconds taken, if your API reports it. */
  duration?: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Reasoning({ active, duration, defaultOpen = false, children, className }: ReasoningProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState(defaultOpen || !!active);
  const [elapsed, setElapsed] = React.useState<number | null>(null);
  const was = React.useRef(!!active);

  React.useEffect(() => {
    if (!active) { if (was.current) setOpen(defaultOpen); was.current = false; return; }
    was.current = true;
    setOpen(true);
    const start = Date.now();
    setElapsed(0);
    const timer = setInterval(() => setElapsed(Math.round((Date.now() - start) / 1000)), 500);
    return () => clearInterval(timer);
  }, [active, defaultOpen]);

  const seconds = duration ?? elapsed;
  const title = active ? `Thinking${seconds ? ` for ${seconds}s` : ""}` : seconds === null ? "Reasoning" : `Thought for ${Math.max(1, seconds)}s`;

  return (
    <div data-slot="dd-reasoning" className={cn("w-full rounded-2xl text-left text-dd-text transition-shadow duration-300", open ? "shadow-dd-inset" : "shadow-dd-raised-sm", className)}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
        <span aria-hidden="true" className={cn("text-dd-accent-ink", active && "animate-pulse")}>✦</span>
        <span className="flex-1 tabular-nums">{title}</span>
        <span aria-hidden="true" className={cn("text-dd-muted transition-transform duration-300 ease-dd-spring", open && "rotate-180")}>▾</span>
      </button>
      <div id={id} className={cn("grid transition-[grid-template-rows,visibility] duration-350 ease-dd-out", open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]")}>
        <div className="overflow-hidden"><div className="mx-4 mb-4 border-l-2 border-dd-accent pl-3 text-[13px] leading-relaxed text-dd-muted">{children}</div></div>
      </div>
    </div>
  );
}
