"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./checkbox.css";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "size"> {
  label?: React.ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, onCheckedChange, className, ...props }, ref) {
  return (
    <label className={cx("dd-checkbox", className)}>
      <input {...props} ref={ref} type="checkbox" onChange={(e) => onCheckedChange?.(e.target.checked)} />
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4L18.5 8" pathLength="1" /></svg>
      {label && <span>{label}</span>}
    </label>
  );
});
