"use client";
import * as React from "react";
import { cx, useControllable } from "./dd-utils";
import "./dd-theme.css";
import "./radio-group.css";

export interface RadioOption { value: string; label: string; description?: string; disabled?: boolean }
export interface RadioGroupProps {
  label: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  className?: string;
}

export function RadioGroup({ label, options, value, defaultValue = "", onValueChange, name, className }: RadioGroupProps) {
  const auto = React.useId();
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  return (
    <fieldset className={cx("dd-radio", className)}>
      <legend>{label}</legend>
      {options.map((o) => (
        <label key={o.value}>
          <input type="radio" name={name ?? auto} value={o.value} disabled={o.disabled} checked={current === o.value} onChange={() => setCurrent(o.value)} />
          <span className="dd-radio__dot" aria-hidden="true" />
          <span><strong>{o.label}</strong>{o.description && <small>{o.description}</small>}</span>
        </label>
      ))}
    </fieldset>
  );
}
