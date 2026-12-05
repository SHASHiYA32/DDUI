"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface TooltipProps { content: string; side?: "top" | "bottom"; children: React.ReactElement<{ "aria-describedby"?: string }>; className?: string; contentClassName?: string }

export function Tooltip({ content, side = "top", children, className, contentClassName }: TooltipProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  return (
    <span data-slot="dd-tooltip" className={cn("relative inline-flex", className)}
      onPointerEnter={() => setOpen(true)} onPointerLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {React.cloneElement(children, { "aria-describedby": id })}
      <span role="tooltip" id={id}
        className={cn("absolute left-1/2 z-50 w-max max-w-56 -translate-x-1/2 rounded-[10px] bg-dd-text px-3 py-2 text-center text-xs font-semibold leading-snug text-dd-bg transition-all duration-200 ease-dd-spring after:absolute after:inset-x-0 after:h-3", side === "top" ? "bottom-[calc(100%+10px)] after:top-full" : "top-[calc(100%+10px)] after:bottom-full", open ? "visible scale-100 opacity-100" : "invisible scale-90 opacity-0", contentClassName)}>{content}</span>
    </span>
  );
}
