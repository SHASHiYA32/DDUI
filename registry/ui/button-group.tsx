import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

/** Joins buttons (and text or separators) into one connected control. Give it an aria-label. */
export function ButtonGroup({ orientation = "horizontal", className, ...props }: ButtonGroupProps) {
  const row = orientation === "horizontal";
  return (
    <div
      role="group"
      data-slot="dd-button-group"
      data-orientation={orientation}
      className={cn(
        "inline-flex w-fit max-w-full items-stretch rounded-[14px] bg-dd-bg shadow-dd-raised-sm",
        row ? "flex-row" : "flex-col",
        "[&>*]:rounded-none! [&>*]:shadow-none! [&>*]:translate-y-0! [&>*]:active:scale-100!",
        row
          ? "[&>*:first-child]:rounded-s-[14px]! [&>*:last-child]:rounded-e-[14px]! [&>*+*]:border-s! [&>*+*]:border-dd-line!"
          : "[&>*:first-child]:rounded-t-[14px]! [&>*:last-child]:rounded-b-[14px]! [&>*+*]:border-t! [&>*+*]:border-dd-line!",
        "[&>*:focus-visible]:relative [&>*:focus-visible]:z-10",
        className,
      )}
      {...props}
    />
  );
}

/** Static text that sits inside a group, such as a prefix or a count. */
export function ButtonGroupText({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex h-11 items-center px-4 text-sm font-semibold text-dd-muted", className)} {...props} />;
}

/** A thicker divider between two parts of a group. */
export function ButtonGroupSeparator({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span role="separator" aria-hidden="true" className={cn("w-px self-stretch bg-dd-line", className)} {...props} />;
}
