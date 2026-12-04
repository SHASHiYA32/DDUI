"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./switch.css";

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "size"> {
  label?: React.ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, onCheckedChange, className, ...props }, ref) {
  return (
    <label className={cx("dd-switch", className)}>
      <input {...props} ref={ref} type="checkbox" role="switch" onChange={(e) => onCheckedChange?.(e.target.checked)} />
      <span className="dd-switch__track" aria-hidden="true"><span className="dd-switch__thumb" /></span>
      {label && <span>{label}</span>}
    </label>
  );
});
