import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva("inline-flex items-center gap-2 rounded-full bg-dd-bg px-3 py-1.5 text-xs font-bold leading-tight shadow-dd-raised-sm", {
  variants: { tone: { accent: "text-dd-accent-ink", success: "text-dd-success", warning: "text-dd-warning", danger: "text-dd-danger", neutral: "text-dd-muted" } },
  defaultVariants: { tone: "accent" },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  /** Adds a pulsing status dot. */
  live?: boolean;
}

export function Badge({ tone, live, className, children, ...props }: BadgeProps) {
  return (
    <span data-slot="dd-badge" {...props} className={cn(badgeVariants({ tone }), className)}>
      {live && <i aria-hidden="true" className="relative size-2 rounded-full bg-current after:absolute after:inset-0 after:animate-dd-pulse after:rounded-full after:bg-inherit" />}
      {children}
    </span>
  );
}
