"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface PaginationProps { page: number; pageCount: number; onPageChange: (page: number) => void; label?: string; className?: string }

/** Always shows the first, last and neighbouring pages. */
function pages(page: number, count: number): (number | "gap")[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.max(2, Math.min(page - 1, count - 4));
  const middle = [start, start + 1, start + 2];
  return [1, start > 2 ? "gap" : 2, ...middle.filter((n) => start > 2 || n > 2), ...(start + 3 < count - 1 ? ["gap" as const] : start + 3 === count - 1 ? [count - 1] : []), count];
}

const item = "grid h-9 w-9 min-w-0 max-w-full cursor-pointer place-items-center rounded-[11px] text-sm font-semibold tabular-nums transition duration-200 ease-dd-out enabled:hover:text-dd-accent-ink disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink";

export function Pagination({ page, pageCount, onPageChange, label = "Pagination", className }: PaginationProps) {
  return (
    <nav data-slot="dd-pagination" aria-label={label} className={cn("max-w-full text-dd-text", className)}>
      <ul className="flex max-w-full items-center gap-1 sm:gap-1.5 *:min-w-0">
        <li><button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={cn(item, "shadow-dd-raised-sm enabled:active:shadow-dd-inset")}>‹</button></li>
        {pages(page, pageCount).map((p, i) => (
          <li key={p === "gap" ? `gap-${i}` : p}>
            {p === "gap" ? <span aria-hidden="true" className="px-1 text-dd-muted">…</span> : (
              <button type="button" aria-label={`Page ${p}`} aria-current={p === page ? "page" : undefined} onClick={() => onPageChange(p)} className={cn(item, p === page ? "text-dd-accent-ink shadow-dd-inset" : "shadow-dd-raised-sm")}>{p}</button>
            )}
          </li>
        ))}
        <li><button type="button" aria-label="Next page" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} className={cn(item, "shadow-dd-raised-sm enabled:active:shadow-dd-inset")}>›</button></li>
      </ul>
    </nav>
  );
}
