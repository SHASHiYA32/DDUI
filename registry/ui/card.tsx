import * as React from "react";
import { cn } from "@/lib/utils";

type Div = React.HTMLAttributes<HTMLDivElement>;

export const Card = React.forwardRef<HTMLDivElement, Div & { interactive?: boolean; inset?: boolean }>(
  ({ className, interactive, inset, ...props }, ref) => (
    <div ref={ref} data-slot="dd-card" {...props}
      className={cn("flex flex-col gap-[18px] rounded-3xl bg-dd-bg p-6 text-left text-dd-text shadow-dd-raised", inset && "shadow-dd-inset", interactive && "transition duration-300 ease-dd-out hover:-translate-y-1 hover:shadow-dd-raised-lg", className)} />
  ),
);
Card.displayName = "Card";
export const CardHeader = ({ className, ...p }: Div) => <div {...p} className={cn("grid gap-1", className)} />;
export const CardTitle = ({ className, ...p }: React.HTMLAttributes<HTMLHeadingElement>) => <h3 {...p} className={cn("text-lg font-bold leading-snug tracking-tight", className)} />;
export const CardDescription = ({ className, ...p }: React.HTMLAttributes<HTMLParagraphElement>) => <p {...p} className={cn("text-sm leading-relaxed text-dd-muted", className)} />;
export const CardContent = ({ className, ...p }: Div) => <div {...p} className={cn(className)} />;
export const CardFooter = ({ className, ...p }: Div) => <div {...p} className={cn("flex flex-wrap justify-end gap-3", className)} />;
