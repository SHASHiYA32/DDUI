"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "size"> {
  label?: React.ReactNode;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, onCheckedChange, className, ...props }, ref) {
  return (
    <label data-slot="dd-switch" className={cn("relative inline-flex cursor-pointer items-center gap-3 text-left text-[15px] font-medium text-dd-text has-disabled:cursor-not-allowed has-disabled:opacity-55", className)}>
      <input {...props} ref={ref} type="checkbox" role="switch" onChange={(e) => onCheckedChange?.(e.target.checked)} className="peer absolute h-[30px] w-14 cursor-[inherit] opacity-0" />
      <span aria-hidden="true" className="pointer-events-none h-[30px] w-14 shrink-0 rounded-full bg-dd-bg p-1 shadow-dd-inset transition-colors duration-250 peer-checked:bg-dd-accent peer-checked:shadow-[inset_2px_2px_6px_rgb(0_0_0/0.3)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-dd-accent-ink *:block *:size-[22px] *:rounded-full *:bg-dd-muted *:shadow-dd-raised-sm *:transition-all *:duration-300 *:ease-dd-spring peer-checked:*:translate-x-[26px] peer-checked:*:bg-white peer-active:*:w-7 peer-checked:peer-active:*:translate-x-5"><span /></span>
      {label && <span>{label}</span>}
    </label>
  );
});
