import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./badge.css";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "accent" | "success" | "warning" | "danger" | "neutral";
  /** Adds a pulsing status dot. */
  live?: boolean;
}

export function Badge({ tone = "accent", live, className, children, ...props }: BadgeProps) {
  return <span {...props} className={cx("dd-badge", className)} data-tone={tone}>{live && <i aria-hidden="true" />}{children}</span>;
}
