"use client";
import * as React from "react";
import { cx, useControllable } from "./dd-utils";
import "./dd-theme.css";
import "./otp-input.css";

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
    <div className={cx("dd-otp", className)}>
      <label htmlFor={id}>{label}</label>
      <div className="dd-otp__wrap">
        <input id={id} name={name} inputMode="numeric" autoComplete="one-time-code" value={code}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          onSelect={(e) => { const el = e.currentTarget; el.setSelectionRange(el.value.length, el.value.length); }}
          onChange={(e) => {
            const next = e.target.value.replace(/\D/g, "").slice(0, length);
            setCode(next);
            if (next.length === length && next !== code) onComplete?.(next);
          }} />
        {Array.from({ length }, (_, i) => (
          <span key={i} aria-hidden="true" data-active={(focused && i === Math.min(code.length, length - 1)) || undefined} data-filled={!!code[i] || undefined}>{code[i] && <b>{code[i]}</b>}</span>
        ))}
      </div>
    </div>
  );
}
