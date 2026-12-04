"use client";
import * as React from "react";
import { cx, useControllable } from "./dd-utils";
import "./dd-theme.css";
import "./slider.css";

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
    <div className={cx("dd-slider", className)} style={{ "--dd-pos": `${percent}%` } as React.CSSProperties}>
      <div className="dd-slider__head"><label htmlFor={id}>{label}</label><output htmlFor={id}>{format(current)}</output></div>
      <input id={id} type="range" name={name} min={min} max={max} step={step} value={current} disabled={disabled} aria-valuetext={format(current)} onChange={(e) => setCurrent(Number(e.target.value))} />
    </div>
  );
}
