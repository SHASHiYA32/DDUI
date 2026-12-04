"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./dialog.css";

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
    <dialog ref={ref} className={cx("dd-dialog", className)} aria-labelledby={`${id}-t`} aria-describedby={description ? `${id}-d` : undefined}
      onClose={() => { if (open) onOpenChange(false); }}
      onClick={(e) => { if (e.target === e.currentTarget) onOpenChange(false); }}>
      <div className="dd-dialog__body">
        <button type="button" className="dd-dialog__close" aria-label="Close" onClick={() => onOpenChange(false)}>×</button>
        <h2 id={`${id}-t`}>{title}</h2>
        {description && <p id={`${id}-d`}>{description}</p>}
        {children}
        {footer && <div className="dd-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
}
