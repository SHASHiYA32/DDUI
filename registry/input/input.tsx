"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./input.css";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  hint?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, icon, id, className, type = "text", ...props }, ref,
) {
  const auto = React.useId();
  const field = id ?? auto;
  const [shown, setShown] = React.useState(false);
  const note = error || hint;
  return (
    <div className={cx("dd-input", className)} data-invalid={error ? true : undefined}>
      <label htmlFor={field}>{label}</label>
      <div className="dd-input__box">
        {icon && <span className="dd-input__icon" aria-hidden="true">{icon}</span>}
        <input {...props} ref={ref} id={field} type={type === "password" && shown ? "text" : type} aria-invalid={error ? true : undefined} aria-describedby={note ? `${field}-note` : undefined} />
        {type === "password" && (
          <button type="button" className="dd-input__toggle" aria-pressed={shown} aria-label="Show password" onClick={() => setShown(!shown)}>{shown ? "Hide" : "Show"}</button>
        )}
      </div>
      {note && <p key={note} id={`${field}-note`} className="dd-input__note" role={error ? "alert" : undefined}>{note}</p>}
    </div>
  );
});
