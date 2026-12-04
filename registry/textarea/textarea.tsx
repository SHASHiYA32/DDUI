"use client";
import * as React from "react";
import { cx, useControllable } from "./dd-utils";
import "./dd-theme.css";
import "./textarea.css";

export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "defaultValue"> {
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/** Grows with its content. Pass maxLength to show a counter. */
export function Textarea({ label, value, defaultValue = "", onValueChange, onChange, maxLength, id, className, rows = 3, ...props }: TextareaProps) {
  const auto = React.useId();
  const field = id ?? auto;
  const [text, setText] = useControllable(value, defaultValue, onValueChange);
  const ref = React.useRef<HTMLTextAreaElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);
  return (
    <div className={cx("dd-textarea", className)}>
      <label htmlFor={field}>{label}</label>
      <textarea {...props} ref={ref} id={field} rows={rows} maxLength={maxLength} value={text} onChange={(e) => { setText(e.target.value); onChange?.(e); }} />
      {maxLength !== undefined && <span className="dd-textarea__count">{text.length} / {maxLength}</span>}
    </div>
  );
}
