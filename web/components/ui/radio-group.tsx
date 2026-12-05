"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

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
    <fieldset data-slot="dd-radio-group" className={cn("grid w-full gap-3.5 text-left text-dd-text", className)}>
      <legend className="mb-3 text-sm font-semibold">{label}</legend>
      {options.map((o) => (
        <label key={o.value} className="relative flex cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-3.5 shadow-dd-raised-sm transition-shadow duration-250 ease-dd-out has-checked:shadow-dd-inset has-disabled:cursor-not-allowed has-disabled:opacity-55 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-dd-accent-ink">
          <input type="radio" name={name ?? auto} value={o.value} disabled={o.disabled} checked={current === o.value} onChange={() => setCurrent(o.value)} className="peer absolute opacity-0" />
          <span aria-hidden="true" className="grid size-[22px] shrink-0 place-items-center rounded-full shadow-dd-inset *:size-3 *:scale-0 *:rounded-full *:bg-[image:var(--dd-fill)] *:transition-transform *:duration-300 *:ease-dd-spring peer-checked:*:scale-100"><span /></span>
          <span>
            <strong className="block text-[15px] font-semibold">{o.label}</strong>
            {o.description && <small className="block text-[13px] text-dd-muted">{o.description}</small>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
