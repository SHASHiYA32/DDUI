import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./skeleton.css";

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> { width?: number | string; height?: number | string; circle?: boolean }

export function Skeleton({ width = "100%", height = 16, circle, className, style, ...props }: SkeletonProps) {
  return <span aria-hidden="true" {...props} className={cx("dd-skeleton", className)} style={{ width: circle ? height : width, height, borderRadius: circle ? "50%" : undefined, ...style }} />;
}
