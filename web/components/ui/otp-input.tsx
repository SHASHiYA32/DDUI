"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface OtpInputProps {
  label: string;
  length?: number;
  value?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  name?: string;
  className?: string;
}

/** One real input behind the boxes, so paste and one-time-code autofill work. */
export function OtpInput({ label, length = 6, value, onValueChange, onComplete, name, className }: OtpInputProps) {
  const id = React.useId();
  const [code, setCode] = useControllable(value, "", onValueChange);
  const [focused, setFocused] = React.useState(false);
  return (
    <div data-slot="dd-otp-input" style={{ maxWidth: length * 56 - 10 }} className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-2.5 text-left text-dd-text", className)}>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <div className="relative flex gap-2.5">
        <input id={id} name={name} inputMode="numeric" autoComplete="one-time-code" value={code}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          onSelect={(e) => { const el = e.currentTarget; el.setSelectionRange(el.value.length, el.value.length); }}
          onChange={(e) => {
            const next = e.target.value.replace(/\D/g, "").slice(0, length);
            setCode(next);
            if (next.length === length && next !== code) onComplete?.(next);
          }}
          className="absolute inset-0 z-10 w-full cursor-text text-base opacity-0" />
        {Array.from({ length }, (_, i) => (
          <span key={i} aria-hidden="true"
            className={cn("grid h-[54px] min-w-0 flex-1 place-items-center rounded-[14px] text-[22px] font-bold shadow-dd-raised-sm transition duration-300 ease-dd-spring", code[i] && "text-dd-accent-ink shadow-dd-inset", focused && i === Math.min(code.length, length - 1) && "-translate-y-0.5 shadow-dd-inset ring-2 ring-dd-accent-ink")}>
            {code[i] && <b className="animate-dd-pop">{code[i]}</b>}
          </span>
        ))}
      </div>
    </div>
  );
}
