"use client";
import * as React from "react";
import { useControllable, useOutside } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface DatePickerProps {
  label: string;
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  min?: Date;
  max?: Date;
  placeholder?: string;
  /** Submits the date as YYYY-MM-DD with a form. */
  name?: string;
  locale?: string;
  className?: string;
}

// All maths uses local calendar days, so time zones never shift a date.
const day = (y: number, m: number, d: number) => new Date(y, m, d);
const strip = (d: Date) => day(d.getFullYear(), d.getMonth(), d.getDate());
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d: Date, n: number) => day(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const last = day(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return day(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};

const nav = "grid size-9 cursor-pointer place-items-center rounded-[11px] text-lg shadow-dd-raised-sm active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink";

export function DatePicker({ label, value, defaultValue = null, onValueChange, min, max, placeholder = "Pick a date", name, locale = "en-US", className }: DatePickerProps) {
  const id = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const grid = React.useRef<HTMLTableElement>(null);
  const [selected, setSelected] = useControllable<Date | null>(value, defaultValue, onValueChange);
  const [open, setOpen] = React.useState(false);
  const [cursor, setCursor] = React.useState<Date | null>(null);
  const moveFocus = React.useRef(false);
  useOutside(root, open, () => setOpen(false));

  const clampDate = (d: Date) => (min && d < strip(min) ? strip(min) : max && d > strip(max) ? strip(max) : d);
  const blocked = (d: Date) => Boolean((min && d < strip(min)) || (max && d > strip(max)));
  const focused = cursor ?? clampDate(strip(selected ?? new Date()));
  const first = day(focused.getFullYear(), focused.getMonth(), 1);
  const gridStart = addDays(first, -first.getDay());
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d)));
  const title = first.toLocaleDateString(locale, { month: "long", year: "numeric" });

  React.useEffect(() => {
    if (!open || !moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-date="${iso(focused)}"]`)?.focus({ preventScroll: true });
  });

  const show = () => { setCursor(clampDate(strip(selected ?? new Date()))); moveFocus.current = true; setOpen(true); };
  const close = () => { setOpen(false); trigger.current?.focus(); };
  const pick = (d: Date) => { if (blocked(d)) return; setSelected(d); close(); };
  const go = (d: Date) => { moveFocus.current = true; setCursor(clampDate(d)); };

  const onGridKey = (e: React.KeyboardEvent) => {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1), ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7), ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -focused.getDay()), End: () => addDays(focused, 6 - focused.getDay()),
      PageUp: () => addMonths(focused, -1), PageDown: () => addMonths(focused, 1),
    };
    if (moves[e.key]) { e.preventDefault(); go(moves[e.key]()); }
  };

  return (
    <div ref={root} data-slot="dd-date-picker" onKeyDown={(e) => { if (open && e.key === "Escape") { e.preventDefault(); close(); } }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      className={cn("relative grid w-full gap-2 text-left text-dd-text", className)}>
      <span id={`${id}-l`} className="text-sm font-semibold">{label}</span>
      <button type="button" ref={trigger} aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-l ${id}-v`} onClick={() => (open ? setOpen(false) : show())}
        className="flex h-12 cursor-pointer items-center justify-between gap-3 rounded-[14px] px-4 text-[15px] shadow-dd-raised-sm aria-expanded:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
        <span id={`${id}-v`} className={cn(!selected && "text-dd-muted")}>{selected ? selected.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" }) : placeholder}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"><path d="M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM3 10h18M8 3v4M16 3v4" /></svg>
      </button>
      {open && (
        <div role="dialog" aria-label={label} className="absolute left-0 top-[calc(100%+10px)] z-40 w-[304px] max-w-[calc(100vw-32px)] animate-dd-panel rounded-2xl border border-dd-line bg-dd-bg p-3 shadow-dd-float">
          <div className="mb-2 flex items-center justify-between">
            <button type="button" aria-label="Previous month" className={nav} onClick={() => setCursor(clampDate(addMonths(focused, -1)))}>‹</button>
            <strong aria-live="polite" className="text-sm">{title}</strong>
            <button type="button" aria-label="Next month" className={nav} onClick={() => setCursor(clampDate(addMonths(focused, 1)))}>›</button>
          </div>
          <table ref={grid} role="grid" aria-label={title} onKeyDown={onGridKey} className="w-full table-fixed border-separate border-spacing-0.5 text-center text-[13px]">
            <thead><tr>{weeks[0].map((d) => <th key={d.getDay()} scope="col" abbr={d.toLocaleDateString(locale, { weekday: "long" })} className="pb-1 text-xs font-bold text-dd-muted">{d.toLocaleDateString(locale, { weekday: "narrow" })}</th>)}</tr></thead>
            <tbody key={title} className="animate-dd-panel">
              {weeks.map((week) => (
                <tr key={iso(week[0])}>
                  {week.map((d) => {
                    const on = !!selected && iso(d) === iso(selected);
                    return (
                      <td key={iso(d)} role="gridcell" aria-selected={on} className="p-0">
                        <button type="button" data-date={iso(d)} tabIndex={iso(d) === iso(focused) ? 0 : -1} disabled={blocked(d)} onClick={() => pick(d)}
                          aria-label={d.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })} aria-current={iso(d) === iso(new Date()) ? "date" : undefined}
                          className={cn("grid aspect-square w-full cursor-pointer place-items-center rounded-[10px] font-medium tabular-nums transition duration-200 enabled:hover:shadow-dd-raised-sm disabled:cursor-not-allowed disabled:opacity-35 aria-[current=date]:font-extrabold aria-[current=date]:text-dd-accent-ink focus-visible:outline-2 focus-visible:outline-dd-accent-ink", d.getMonth() !== first.getMonth() && "text-dd-muted", on && "bg-[image:var(--dd-fill)] font-bold !text-dd-on-accent")}>
                          {d.getDate()}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {name && <input type="hidden" name={name} value={selected ? iso(selected) : ""} />}
    </div>
  );
}
