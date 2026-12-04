"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./button.css";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "soft" | "solid" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  /** Shows a spinner and blocks clicks. */
  loading?: boolean;
  /** Shows a drawn check mark in place of the label. */
  success?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "soft", size = "md", loading, success, className, children, type = "button", disabled, onPointerDown, ...props }, ref,
) {
  const [ripple, setRipple] = React.useState<{ x: number; y: number; id: number } | null>(null);
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx("dd-button", className)}
      data-variant={variant}
      data-size={size}
      data-state={loading ? "loading" : success ? "success" : undefined}
      onPointerDown={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        setRipple({ x: e.clientX - box.left, y: e.clientY - box.top, id: e.timeStamp });
        onPointerDown?.(e);
      }}
    >
      <span className="dd-button__label">{children}</span>
      {loading && <span className="dd-button__spinner" aria-hidden="true" />}
      {!loading && success && (
        <svg className="dd-button__check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" /></svg>
      )}
      {ripple && <span key={ripple.id} className="dd-button__ripple" aria-hidden="true" style={{ left: ripple.x, top: ripple.y }} />}
    </button>
  );
});
