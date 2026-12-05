"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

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
    <div data-slot="dd-textarea" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-2 text-left text-dd-text", className)}>
      <label htmlFor={field} className="text-sm font-semibold">{label}</label>
      <textarea {...props} ref={ref} id={field} rows={rows} maxLength={maxLength} value={text} onChange={(e) => { setText(e.target.value); onChange?.(e); }}
        className="max-h-80 w-full resize-none rounded-2xl border-0 bg-dd-bg px-4 py-3.5 text-base leading-normal shadow-dd-inset transition-[height] duration-200 placeholder:text-dd-muted focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink" />
      {maxLength !== undefined && <span className="justify-self-end text-xs tabular-nums text-dd-muted">{text.length} / {maxLength}</span>}
    </div>
  );
}
