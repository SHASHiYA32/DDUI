import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./progress.css";

export interface ProgressProps { label: string; value?: number; className?: string }
const limit = (v: number) => Math.min(100, Math.max(0, v));

/** Leave value out for an indeterminate bar. */
export function Progress({ label, value, className }: ProgressProps) {
  const v = value === undefined ? undefined : limit(value);
  return (
    <div className={cx("dd-progress", className)}>
      <div className="dd-progress__head"><span>{label}</span>{v !== undefined && <span>{Math.round(v)}%</span>}</div>
      <div className="dd-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} data-busy={v === undefined || undefined}>
        <span style={v === undefined ? undefined : { width: `${v}%` }} />
      </div>
    </div>
  );
}

export function ProgressRing({ label, value, size = 110, className }: ProgressProps & { value: number; size?: number }) {
  const v = limit(value);
  return (
    <div className={cx("dd-ring", className)} style={{ width: size, height: size }} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="38" />
        <circle cx="50" cy="50" r="38" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - v} />
      </svg>
      <strong>{Math.round(v)}%</strong>
    </div>
  );
}
