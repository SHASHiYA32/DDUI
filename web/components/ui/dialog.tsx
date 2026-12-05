"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

/** Built on the native dialog element: focus trapping and Escape come from the browser. */
export function Dialog({ open, onOpenChange, title, description, children, footer, className }: DialogProps) {
  const id = React.useId();
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog ref={ref} data-slot="dd-dialog" aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined}
      onClose={() => { if (open) onOpenChange(false); }}
      onClick={(e) => { if (e.target === e.currentTarget) onOpenChange(false); }}
      className={cn("m-auto max-h-[calc(100dvh-32px)] w-[min(460px,calc(100vw-32px))] translate-y-4 scale-95 rounded-[26px] border border-dd-line bg-dd-bg p-0 text-dd-text opacity-0 shadow-dd-float transition-all transition-discrete duration-300 ease-dd-spring backdrop:bg-slate-950/50 backdrop:backdrop-blur-[5px] open:translate-y-0 open:scale-100 open:opacity-100 starting:open:translate-y-4 starting:open:scale-95 starting:open:opacity-0", className)}>
      <div className="relative grid gap-4 p-7 text-left">
        <button type="button" aria-label="Close" onClick={() => onOpenChange(false)} className="absolute right-5 top-5 size-[34px] cursor-pointer rounded-[11px] bg-dd-bg text-xl leading-none shadow-dd-raised-sm active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">×</button>
        <h2 id={`${id}-t`} className="pr-10 text-xl font-bold leading-snug">{title}</h2>
        {description && <p id={`${id}-d`} className="text-sm leading-relaxed text-dd-muted">{description}</p>}
        {children}
        {footer && <div className="mt-1 flex flex-wrap justify-end gap-3">{footer}</div>}
      </div>
    </dialog>
  );
}
