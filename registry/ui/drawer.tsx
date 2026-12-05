"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  side?: "right" | "left" | "bottom";
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

const sides = {
  right: "ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(400px,calc(100vw-40px))] rounded-l-3xl translate-x-full open:translate-x-0 starting:open:translate-x-full",
  left: "mr-auto ml-0 my-0 h-dvh max-h-dvh w-[min(400px,calc(100vw-40px))] rounded-r-3xl -translate-x-full open:translate-x-0 starting:open:-translate-x-full",
  bottom: "mt-auto mb-0 mx-auto max-h-[85dvh] w-full max-w-2xl rounded-t-3xl translate-y-full open:translate-y-0 starting:open:translate-y-full",
};

/** A panel that slides in from an edge, built on the native dialog element. */
export function Drawer({ open, onOpenChange, title, description, side = "right", children, footer, className }: DrawerProps) {
  const id = React.useId();
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog ref={ref} data-slot="dd-drawer" aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined}
      onClose={() => { if (open) onOpenChange(false); }} onClick={(e) => { if (e.target === e.currentTarget) onOpenChange(false); }}
      className={cn("max-w-[100vw] border border-dd-line bg-dd-bg p-0 text-dd-text shadow-dd-float transition-all transition-discrete duration-350 ease-dd-out backdrop:bg-slate-950/45 backdrop:backdrop-blur-[3px]", sides[side], className)}>
      <div className="flex h-full max-h-[inherit] flex-col gap-5 p-6 text-left">
        <div className="flex items-start justify-between gap-4">
          <div className="grid gap-1">
            <h2 id={`${id}-t`} className="text-xl font-bold leading-snug">{title}</h2>
            {description && <p id={`${id}-d`} className="text-sm leading-relaxed text-dd-muted">{description}</p>}
          </div>
          <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} className="size-[34px] shrink-0 cursor-pointer rounded-[11px] text-xl leading-none shadow-dd-raised-sm active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">×</button>
        </div>
        <div className="-mx-6 grid min-h-0 flex-1 content-start gap-5 overflow-auto px-6 py-2">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-3">{footer}</div>}
      </div>
    </dialog>
  );
}
