"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface Source { title: string; url: string; snippet?: string }

// Source links often come from model or web output, so only web addresses are linked.
const safe = (url: string) => (/^(https?:\/\/|\/(?!\/)|#)/i.test(url) ? url : undefined);
const host = (url: string) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };

export function Sources({ items, defaultOpen = false, className }: { items: Source[]; defaultOpen?: boolean; className?: string }) {
  const id = React.useId();
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div data-slot="dd-sources" className={cn("grid w-full grid-cols-[minmax(0,1fr)] justify-items-start text-left text-dd-text", className)}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-dd-raised-sm aria-expanded:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
        {items.length} {items.length === 1 ? "source" : "sources"}<span aria-hidden="true" className={cn("transition-transform duration-300", open && "rotate-180")}>▾</span>
      </button>
      <div id={id} className={cn("grid w-full transition-[grid-template-rows,visibility] duration-350 ease-dd-out", open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <ol className="grid grid-cols-[minmax(0,1fr)] gap-3 p-2 pt-3">
            {items.map((s, i) => (
              <li key={`${s.url}-${i}`} className="flex gap-3 rounded-2xl p-3 shadow-dd-raised-sm">
                <Citation index={i + 1} source={s} />
                <span className="grid min-w-0 gap-0.5">
                  <a href={safe(s.url)} target="_blank" rel="noopener noreferrer" className="truncate rounded text-[13px] font-bold hover:text-dd-accent-ink focus-visible:outline-2 focus-visible:outline-dd-accent-ink">{s.title}</a>
                  <span className="truncate text-xs text-dd-muted">{host(s.url)}</span>
                  {s.snippet && <span className="line-clamp-2 text-xs text-dd-muted">{s.snippet}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** A numbered marker to place inside answer text. */
export function Citation({ index, source }: { index: number; source: Source }) {
  return (
    <a data-slot="dd-citation" href={safe(source.url)} target="_blank" rel="noopener noreferrer" title={source.title} aria-label={`Source ${index}: ${source.title}`}
      className="mx-0.5 inline-grid h-5 min-w-5 shrink-0 place-items-center rounded-md px-1 align-text-top text-[11px] font-extrabold text-dd-accent-ink shadow-dd-raised-sm transition-transform duration-200 ease-dd-spring hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-dd-accent-ink">{index}</a>
  );
}
