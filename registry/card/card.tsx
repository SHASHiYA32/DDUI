import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./card.css";

type Div = React.HTMLAttributes<HTMLDivElement>;

export const Card = React.forwardRef<HTMLDivElement, Div & { interactive?: boolean; inset?: boolean }>(
  ({ className, interactive, inset, ...props }, ref) => <div ref={ref} {...props} className={cx("dd-card", className)} data-interactive={interactive || undefined} data-inset={inset || undefined} />,
);
Card.displayName = "Card";
export const CardHeader = ({ className, ...p }: Div) => <div {...p} className={cx("dd-card__header", className)} />;
export const CardTitle = ({ className, ...p }: React.HTMLAttributes<HTMLHeadingElement>) => <h3 {...p} className={cx("dd-card__title", className)} />;
export const CardDescription = ({ className, ...p }: React.HTMLAttributes<HTMLParagraphElement>) => <p {...p} className={cx("dd-card__description", className)} />;
export const CardContent = ({ className, ...p }: Div) => <div {...p} className={cx("dd-card__content", className)} />;
export const CardFooter = ({ className, ...p }: Div) => <div {...p} className={cx("dd-card__footer", className)} />;
