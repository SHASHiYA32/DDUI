"use client";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden border-0 font-semibold leading-none transition duration-200 ease-dd-out enabled:hover:-translate-y-px enabled:active:translate-y-0 enabled:active:scale-[0.98] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink",
  {
    variants: {
      variant: {
        soft: "bg-dd-bg text-dd-text shadow-dd-raised-sm enabled:hover:text-dd-accent-ink enabled:active:shadow-dd-inset",
        solid: "bg-[image:var(--dd-fill)] text-dd-on-accent shadow-dd-glow",
        ghost: "bg-transparent text-dd-text enabled:hover:text-dd-accent-ink enabled:hover:shadow-dd-raised-sm enabled:active:shadow-dd-inset",
        danger: "bg-dd-bg text-dd-danger shadow-dd-raised-sm enabled:active:shadow-dd-inset",
      },
      size: {
        sm: "h-9 rounded-[11px] px-4 text-[13px]",
        md: "h-11 rounded-[14px] px-[22px] text-[15px]",
        lg: "h-[54px] rounded-[18px] px-8 text-base",
        icon: "size-11 rounded-[14px]",
      },
    },
    defaultVariants: { variant: "soft", size: "md" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /** Shows a spinner and blocks clicks. */
  loading?: boolean;
  /** Shows a drawn check mark in place of the label. */
  success?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, loading, success, className, children, type = "button", disabled, onPointerDown, ...props }, ref,
) {
  const [ripple, setRipple] = React.useState<{ x: number; y: number; id: number } | null>(null);
  const busy = loading || success;
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-slot="dd-button"
      data-state={loading ? "loading" : success ? "success" : undefined}
      className={cn(buttonVariants({ variant, size }), disabled && !loading && "opacity-55", className)}
      onPointerDown={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        setRipple({ x: e.clientX - box.left, y: e.clientY - box.top, id: e.timeStamp });
        onPointerDown?.(e);
      }}
    >
      <span className={cn("inline-flex items-center gap-2 transition duration-300 ease-dd-out", busy && "translate-y-2 opacity-0")}>{children}</span>
      {loading && <span aria-hidden="true" className="absolute left-[calc(50%-9px)] top-[calc(50%-9px)] size-[18px] animate-dd-spin rounded-full border-[2.5px] border-current border-r-transparent" />}
      {!loading && success && (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute left-[calc(50%-11px)] top-[calc(50%-11px)] size-[22px] fill-none stroke-current stroke-3 [stroke-linecap:round] [stroke-linejoin:round]">
          <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" className="animate-dd-draw [stroke-dasharray:1]" />
        </svg>
      )}
      {ripple && <span key={ripple.id} aria-hidden="true" style={{ left: ripple.x, top: ripple.y }} className="pointer-events-none absolute -ml-1.5 -mt-1.5 size-3 animate-dd-ripple rounded-full bg-current opacity-0" />}
    </button>
  );
});
