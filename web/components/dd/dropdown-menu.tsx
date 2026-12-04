"use client";
import * as React from "react";
import { cx, useOutside } from "./dd-utils";
import "./dd-theme.css";
import "./dropdown-menu.css";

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
    <div className={cx("dd-menu", className)} ref={root} data-open={open || undefined} data-align={align} onKeyDown={onKey}>
      <button type="button" ref={trigger} className="dd-menu__trigger" aria-haspopup="menu" aria-expanded={open} aria-controls={`${id}-m`} onClick={() => { start.current = 0; setOpen(!open); }}>{label}</button>
      <div role="menu" id={`${id}-m`} className="dd-menu__list">
        {items.map((item, i) => (
          <button type="button" role="menuitem" tabIndex={-1} key={item.label} data-danger={item.danger || undefined} style={{ transitionDelay: open ? `${i * 35}ms` : "0ms" }}
            onClick={() => { close(); item.onSelect?.(); }}>
            {item.label}{item.shortcut && <kbd>{item.shortcut}</kbd>}
          </button>
        ))}
      </div>
    </div>
  );
}
