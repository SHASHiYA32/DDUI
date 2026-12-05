"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Pagination } from "./pagination";

export interface Column<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: "left" | "right";
  render?: (row: T) => React.ReactNode;
}
export interface DataTableProps<T> {
  caption: string;
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  pageSize?: number;
  searchable?: boolean;
  selectable?: boolean;
  onSelectionChange?: (keys: string[]) => void;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
}

const compare = (a: unknown, b: unknown) =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a ?? "").localeCompare(String(b ?? ""), undefined, { numeric: true });

function Tick({ mixed, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { mixed?: boolean }) {
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => { if (ref.current) ref.current.indeterminate = !!mixed; });
  return (
    <span className="relative inline-grid size-5 place-items-center align-middle">
      <input {...props} ref={ref} type="checkbox" className="peer size-5 cursor-pointer appearance-none rounded-[7px] shadow-dd-inset transition-colors checked:bg-dd-accent indeterminate:bg-dd-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink" />
      <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute size-4 scale-0 fill-none stroke-white stroke-[3.5] transition-transform duration-300 ease-dd-spring [stroke-linecap:round] [stroke-linejoin:round] peer-checked:scale-100 peer-indeterminate:scale-100"><path d={props.checked ? "M5 12.5l4.5 4.5L19 7.5" : "M6 12h12"} /></svg>
    </span>
  );
}

export function DataTable<T extends object>({ caption, columns, rows, rowKey, pageSize = 5, searchable, selectable, onSelectionChange, loading, emptyMessage = "No results.", className }: DataTableProps<T>) {
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState<{ key: keyof T & string; down: boolean } | null>(null);
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<string[]>([]);

  const q = query.trim().toLowerCase();
  const found = q ? rows.filter((r) => columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(q))) : rows;
  const sorted = sort ? [...found].sort((a, b) => compare(a[sort.key], b[sort.key]) * (sort.down ? -1 : 1)) : found;
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pageCount);
  const shown = sorted.slice((current - 1) * pageSize, current * pageSize);

  const choose = (keys: string[]) => { setSelected(keys); onSelectionChange?.(keys); };
  const shownKeys = shown.map(rowKey);
  const allShown = shownKeys.length > 0 && shownKeys.every((k) => selected.includes(k));
  const someShown = shownKeys.some((k) => selected.includes(k));
  const span = columns.length + (selectable ? 1 : 0);

  return (
    <div data-slot="dd-data-table" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-4 rounded-3xl bg-dd-bg p-4 text-left text-dd-text shadow-dd-raised", className)}>
      {searchable && (
        <input type="search" aria-label={`Search ${caption}`} placeholder="Search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          className="h-11 w-full max-w-xs rounded-[14px] bg-transparent px-4 text-[15px] shadow-dd-inset placeholder:text-dd-muted focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink" />
      )}
      <div tabIndex={0} role="region" aria-label={caption} className="overflow-x-auto rounded-xl focus-visible:outline-2 focus-visible:outline-dd-accent-ink">
        <table aria-busy={loading || undefined} className="w-full border-collapse text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-dd-line">
              {selectable && (
                <th scope="col" className="w-10 px-3 py-3">
                  <Tick aria-label="Select all rows on this page" checked={allShown} mixed={someShown && !allShown}
                    onChange={() => choose(allShown ? selected.filter((k) => !shownKeys.includes(k)) : [...new Set([...selected, ...shownKeys])])} />
                </th>
              )}
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th key={c.key} scope="col" aria-sort={active ? (sort.down ? "descending" : "ascending") : undefined} className={cn("whitespace-nowrap px-3 py-3 text-left text-[13px] font-bold text-dd-muted", c.align === "right" && "text-right")}>
                    {c.sortable ? (
                      <button type="button" onClick={() => setSort(!active ? { key: c.key, down: false } : sort.down ? null : { key: c.key, down: true })}
                        className={cn("inline-flex cursor-pointer items-center gap-1.5 rounded-md font-bold hover:text-dd-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink", active && "text-dd-accent-ink")}>
                        {c.header}<span aria-hidden="true" className={cn("inline-block transition duration-300 ease-dd-spring", !active && "opacity-40", active && sort.down && "rotate-180")}>↑</span>
                      </button>
                    ) : c.header}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading ? Array.from({ length: pageSize }, (_, i) => (
              <tr key={i}><td colSpan={span} className="px-3 py-2.5"><span className="relative block h-5 overflow-hidden rounded-md shadow-dd-inset after:absolute after:inset-0 after:animate-dd-sheen after:bg-linear-to-r after:from-transparent after:via-dd-line after:to-transparent" /></td></tr>
            )) : shown.length === 0 ? (
              <tr><td colSpan={span} className="px-3 py-10 text-center text-dd-muted">{emptyMessage}</td></tr>
            ) : shown.map((row, i) => {
              const key = rowKey(row);
              const on = selected.includes(key);
              return (
                <tr key={key} style={{ animationDelay: `${i * 35}ms` }} className={cn("animate-dd-panel border-b border-dd-line [animation-fill-mode:backwards] last:border-0 hover:bg-dd-line/40", on && "bg-dd-line/60")}>
                  {selectable && <td className="px-3 py-3"><Tick aria-label={`Select row ${key}`} checked={on} onChange={() => choose(on ? selected.filter((k) => k !== key) : [...selected, key])} /></td>}
                  {columns.map((c) => <td key={c.key} className={cn("whitespace-nowrap px-3 py-3", c.align === "right" && "text-right tabular-nums")}>{c.render ? c.render(row) : String(row[c.key] ?? "")}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span role="status" className="text-[13px] text-dd-muted">{selectable && selected.length > 0 ? `${selected.length} selected` : `${sorted.length} ${sorted.length === 1 ? "row" : "rows"}`}</span>
        {pageCount > 1 && <Pagination label={`${caption} pages`} page={current} pageCount={pageCount} onPageChange={setPage} />}
      </div>
    </div>
  );
}
