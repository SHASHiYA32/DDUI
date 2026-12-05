"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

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
    <div data-slot="dd-input" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-2 text-left text-dd-text", className)}>
      <label htmlFor={field} className="text-sm font-semibold">{label}</label>
      <div className={cn("group flex h-12 items-center gap-2.5 rounded-[14px] bg-dd-bg px-4 shadow-dd-inset ring-0 ring-dd-accent-ink transition duration-200 focus-within:ring-2", error && "animate-dd-shake ring-2 ring-dd-danger focus-within:ring-dd-danger")}>
        {icon && <span aria-hidden="true" className="flex text-dd-muted transition duration-300 ease-dd-spring group-focus-within:scale-110 group-focus-within:text-dd-accent-ink">{icon}</span>}
        <input {...props} ref={ref} id={field} type={type === "password" && shown ? "text" : type} aria-invalid={error ? true : undefined} aria-describedby={note ? `${field}-note` : undefined}
          className="h-full min-w-0 flex-1 border-0 bg-transparent text-base outline-hidden placeholder:text-dd-muted" />
        {type === "password" && (
          <button type="button" aria-pressed={shown} aria-label="Show password" onClick={() => setShown(!shown)}
            className="cursor-pointer rounded-lg bg-dd-bg px-2.5 py-1 text-xs font-bold shadow-dd-raised-sm active:shadow-dd-inset">{shown ? "Hide" : "Show"}</button>
        )}
      </div>
      {note && <p key={note} id={`${field}-note`} role={error ? "alert" : undefined} className={cn("animate-dd-note text-[13px] text-dd-muted", error && "text-dd-danger")}>{note}</p>}
    </div>
  );
});
