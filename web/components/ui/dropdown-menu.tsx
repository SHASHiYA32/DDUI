"use client";
import * as React from "react";
import { useOutside } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface MenuItem { label: string; onSelect?: () => void; shortcut?: string; danger?: boolean }
export interface DropdownMenuProps { label: React.ReactNode; items: MenuItem[]; align?: "start" | "end"; className?: string }

export function DropdownMenu({ label, items, align = "start", className }: DropdownMenuProps) {
  const id = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [open, setOpen] = React.useState(false);
  const start = React.useRef(0);
  useOutside(root, open, () => setOpen(false));
  const all = () => Array.from(root.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  React.useEffect(() => { if (open) all().at(start.current)?.focus({ preventScroll: true }); }, [open]);

  const close = () => { setOpen(false); trigger.current?.focus(); };
  const onKey = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); start.current = e.key === "ArrowDown" ? 0 : -1; setOpen(true); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); return close(); }
    if (e.key === "Tab") return setOpen(false);
    const list = all();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const next = e.key === "ArrowDown" ? (i + 1) % list.length : e.key === "ArrowUp" ? (i - 1 + list.length) % list.length : e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : -1;
    if (next >= 0) { e.preventDefault(); list[next]?.focus(); }
  };

  return (
    <div ref={root} data-slot="dd-dropdown-menu" onKeyDown={onKey} className={cn("relative inline-block text-dd-text", className)}>
      <button type="button" ref={trigger} aria-haspopup="menu" aria-expanded={open} aria-controls={`${id}-m`} onClick={() => { start.current = 0; setOpen(!open); }}
        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[14px] bg-dd-bg px-5 text-[15px] font-semibold shadow-dd-raised-sm aria-expanded:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">{label}</button>
      <div role="menu" id={`${id}-m`}
        className={cn("absolute top-[calc(100%+10px)] z-40 grid min-w-52 rounded-2xl border border-dd-line bg-dd-bg p-1.5 shadow-dd-float duration-300 ease-dd-spring", align === "end" ? "right-0 origin-top-right" : "left-0 origin-top-left", open ? "visible scale-100 opacity-100 transition-[opacity,scale,translate]" : "invisible -translate-y-1.5 scale-90 opacity-0 transition-all")}>
        {items.map((item, i) => (
          <button type="button" role="menuitem" tabIndex={-1} key={item.label} style={{ transitionDelay: open ? `${i * 35}ms` : "0ms" }}
            onClick={() => { close(); item.onSelect?.(); }}
            className={cn("flex cursor-pointer items-center justify-between gap-5 whitespace-nowrap rounded-[11px] px-3 py-2.5 text-left text-sm transition-[opacity,translate] duration-300 ease-dd-out hover:shadow-dd-inset focus-visible:shadow-dd-inset focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dd-accent-ink", open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0", item.danger && "text-dd-danger")}>
            {item.label}{item.shortcut && <kbd className="font-sans text-xs text-dd-muted">{item.shortcut}</kbd>}
          </button>
        ))}
      </div>
    </div>
  );
}
