"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface SliderProps {
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  name?: string;
  format?: (value: number) => string;
  className?: string;
}

export function Slider({ label, value, defaultValue = 50, onValueChange, min = 0, max = 100, step = 1, disabled, name, format = String, className }: SliderProps) {
  const id = React.useId();
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const percent = max > min ? ((current - min) / (max - min)) * 100 : 0;
  return (
    <div data-slot="dd-slider" className={cn("grid w-full gap-3 text-left text-dd-text", className)}>
      <div className="flex items-center justify-between text-sm font-semibold">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="min-w-13 rounded-[9px] px-2.5 py-1 text-center tabular-nums text-dd-accent-ink shadow-dd-inset">{format(current)}</output>
      </div>
      <input id={id} type="range" name={name} min={min} max={max} step={step} value={current} disabled={disabled} aria-valuetext={format(current)} onChange={(e) => setCurrent(Number(e.target.value))}
        style={{ backgroundImage: "linear-gradient(var(--dd-accent), var(--dd-accent))", backgroundSize: `${percent}% 100%` }}
        className="my-1.5 h-3 w-full cursor-pointer appearance-none rounded-full bg-no-repeat shadow-dd-inset disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-dd-accent-ink [&::-webkit-slider-thumb]:size-[26px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[7px] [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-dd-bg [&::-webkit-slider-thumb]:bg-dd-accent [&::-webkit-slider-thumb]:shadow-dd-raised-sm [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:ease-dd-spring active:[&::-webkit-slider-thumb]:scale-120 [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[7px] [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-dd-bg [&::-moz-range-thumb]:bg-dd-accent" />
    </div>
  );
}
