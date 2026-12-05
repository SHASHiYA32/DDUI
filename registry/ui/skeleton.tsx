import * as React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> { width?: number | string; height?: number | string; circle?: boolean }

export function Skeleton({ width = "100%", height = 16, circle, className, style, ...props }: SkeletonProps) {
  return <span data-slot="dd-skeleton" aria-hidden="true" {...props} style={{ width: circle ? height : width, height, ...style }}
    className={cn("relative block max-w-full shrink-0 overflow-hidden rounded-[10px] shadow-dd-inset after:absolute after:inset-0 after:animate-dd-sheen after:bg-linear-to-r after:from-transparent after:via-dd-line after:to-transparent", circle && "rounded-full", className)} />;
}
