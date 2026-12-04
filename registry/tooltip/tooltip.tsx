"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./tooltip.css";

export interface TooltipProps { content: string; side?: "top" | "bottom"; children: React.ReactElement<{ "aria-describedby"?: string }>; className?: string }

export function Tooltip({ content, side = "top", children, className }: TooltipProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <span className={cx("dd-tooltip", className)} data-side={side} data-open={open || undefined}
      onPointerEnter={() => setOpen(true)} onPointerLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {React.cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id}>{content}</span>
    </span>
  );
}
