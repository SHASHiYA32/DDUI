"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "size"> {
  label?: React.ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, onCheckedChange, className, ...props }, ref) {
  return (
    <label data-slot="dd-checkbox" className={cn("relative inline-flex cursor-pointer items-center gap-3 text-left text-[15px] font-medium text-dd-text has-disabled:cursor-not-allowed has-disabled:opacity-55", className)}>
      <input {...props} ref={ref} type="checkbox" onChange={(e) => onCheckedChange?.(e.target.checked)} className="peer absolute size-[26px] cursor-[inherit] opacity-0" />
      <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none size-[26px] shrink-0 rounded-[9px] bg-dd-bg fill-none stroke-white stroke-[3.2] shadow-dd-inset transition duration-300 ease-dd-spring [stroke-linecap:round] [stroke-linejoin:round] peer-checked:bg-dd-accent peer-checked:shadow-dd-raised-sm peer-active:scale-85 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-dd-accent-ink *:transition-[stroke-dashoffset] *:duration-300 *:[stroke-dasharray:1] *:[stroke-dashoffset:1] peer-checked:*:[stroke-dashoffset:0]">
        <path d="M6 12.5l4 4L18.5 8" pathLength="1" />
      </svg>
      {label && <span>{label}</span>}
    </label>
  );
});
