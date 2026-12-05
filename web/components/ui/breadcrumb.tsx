"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface Crumb { label: string; href?: string }
export interface BreadcrumbProps {
  items: Crumb[];
  /** Longer trails collapse the middle behind a button. */
  maxItems?: number;
  /** Pass your router link, for example Next.js Link. */
  linkAs?: React.ElementType;
  className?: string;
}

export function Breadcrumb({ items, maxItems = 4, linkAs: LinkTag = "a", className }: BreadcrumbProps) {
  const [expanded, setExpanded] = React.useState(false);
  const collapse = !expanded && items.length > maxItems && items.length > 3;
  const shown: (Crumb | "more")[] = collapse ? [items[0], "more", ...items.slice(-2)] : items;
  const link = "rounded-lg px-2.5 py-1.5 transition duration-200 hover:text-dd-accent-ink hover:shadow-dd-raised-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink";
  return (
    <nav data-slot="dd-breadcrumb" aria-label="Breadcrumb" className={cn("text-dd-text", className)}>
      <ol className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl px-2 py-1.5 text-sm font-semibold shadow-dd-inset">
        {shown.map((item, i) => {
          const last = i === shown.length - 1;
          return (
            <li key={item === "more" ? "more" : `${item.label}-${i}`} className="flex animate-dd-panel items-center gap-1">
              {item === "more" ? <button type="button" aria-label="Show all levels" onClick={() => setExpanded(true)} className={cn(link, "cursor-pointer text-dd-muted")}>…</button>
                : last ? <span aria-current="page" className="rounded-lg px-2.5 py-1.5 text-dd-accent-ink shadow-dd-raised-sm">{item.label}</span>
                : item.href ? <LinkTag href={item.href} className={cn(link, "text-dd-muted")}>{item.label}</LinkTag>
                : <span className="px-2.5 py-1.5 text-dd-muted">{item.label}</span>}
              {!last && <span aria-hidden="true" className="text-dd-muted">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
