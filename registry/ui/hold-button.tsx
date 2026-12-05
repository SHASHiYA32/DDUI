"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface HoldButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  onConfirm: () => void;
  /** How long the press must last, in milliseconds. */
  holdMs?: number;
  tone?: "accent" | "danger";
  confirmedLabel?: React.ReactNode;
}

/** Confirms by pressing and holding, so nothing irreversible happens by accident. */
export function HoldButton({ onConfirm, holdMs = 1200, tone = "accent", confirmedLabel = "Done", disabled, className, children, ...props }: HoldButtonProps) {
  const [state, setState] = React.useState<"idle" | "armed" | "holding" | "done">("idle");
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const reset = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const held = React.useRef(false);
  React.useEffect(() => () => { clearTimeout(timer.current); clearTimeout(reset.current); }, []);

  const confirm = () => {
    clearTimeout(reset.current);
    setState("done");
    onConfirm();
    reset.current = setTimeout(() => setState("idle"), 1600);
  };
  const start = () => {
    if (disabled || held.current || state === "done") return;
    held.current = true;
    setState("holding");
    timer.current = setTimeout(() => {
      held.current = false;
      confirm();
    }, holdMs);
  };
  const stop = () => {
    if (!held.current) return;
    held.current = false;
    clearTimeout(timer.current);
    setState("idle");
  };
  const isKey = (key: string) => key === " " || key === "Enter";

  return (
    <button type="button" {...props} data-slot="dd-hold-button" data-state={state} disabled={disabled}
      onPointerDown={(e) => { if (e.button === 0) start(); }} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onBlur={stop}
      onKeyDown={(e) => { if (isKey(e.key)) { e.preventDefault(); if (!e.repeat) start(); } }}
      onKeyUp={(e) => { if (isKey(e.key)) { e.preventDefault(); stop(); } }}
      // Screen readers and voice control send a bare click and cannot hold, so they confirm twice.
      onClick={(e) => {
        if (e.detail !== 0 || state === "done") return;
        if (state === "armed") return confirm();
        setState("armed");
        reset.current = setTimeout(() => setState("idle"), 5000);
      }}
      onContextMenu={(e) => e.preventDefault()}
      className={cn("relative inline-flex h-12 cursor-pointer touch-none select-none items-center justify-center overflow-hidden rounded-2xl bg-dd-bg px-7 text-[15px] font-bold shadow-dd-raised-sm transition-[scale,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink",
        tone === "danger" ? "text-dd-danger" : "text-dd-accent-ink", state === "holding" && "scale-[0.97] shadow-dd-inset", className)}>
      <span aria-hidden="true" style={{ transitionDuration: state === "holding" ? `${holdMs}ms` : "250ms" }} className={cn("absolute inset-x-0 bottom-0 h-1.5 origin-left bg-current transition-transform ease-linear", state === "holding" || state === "done" ? "scale-x-100" : "scale-x-0")} />
      <span aria-live="polite" className="relative">{state === "done" ? <span className="inline-flex animate-dd-pop items-center gap-2">✓ {confirmedLabel}</span> : state === "armed" ? "Activate again to confirm" : children}</span>
      <span className="sr-only">. Press and hold to confirm.</span>
    </button>
  );
}
