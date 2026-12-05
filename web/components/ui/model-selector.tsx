"use client";
import * as React from "react";
import { useControllable, useOutside } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface ModelOption { id: string; name: string; description?: string; badge?: string; disabled?: boolean }
export interface ModelSelectorProps {
  models: ModelOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  label?: string;
  /** Which way the list opens. Use "top" inside a prompt bar. */
  side?: "top" | "bottom";
  className?: string;
}

export function ModelSelector({ models, value, defaultValue, onValueChange, label = "Model", side = "bottom", className }: ModelSelectorProps) {
  const id = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useControllable(value, defaultValue ?? models.find((m) => !m.disabled)?.id ?? "", onValueChange);
  const [open, setOpen] = React.useState(false);
  useOutside(root, open, () => setOpen(false));
  const menu = React.useRef<HTMLDivElement>(null);
  const selected = models.find((m) => m.id === current);
  const options = () => Array.from(root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]:not(:disabled)') ?? []);

  // Nudges the list back on screen when the trigger sits near the right edge.
  React.useLayoutEffect(() => {
    const el = menu.current;
    if (!open || !el) return;
    el.style.marginLeft = "0px";
    const over = (root.current?.getBoundingClientRect().left ?? 0) + el.offsetWidth - (document.documentElement.clientWidth - 12);
    if (over > 0) el.style.marginLeft = `${-over}px`;
  }, [open]);

  React.useEffect(() => {
    if (open) (options().find((o) => o.getAttribute("aria-checked") === "true") ?? options()[0])?.focus({ preventScroll: true });
  }, [open]);

  const close = () => { setOpen(false); trigger.current?.focus(); };

  return (
    <div ref={root} data-slot="dd-model-selector" className={cn("relative inline-block text-left text-dd-text", className)}
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") { e.preventDefault(); return close(); }
        if (e.key === "Tab") return setOpen(false);
        const list = options();
        const i = list.indexOf(document.activeElement as HTMLButtonElement);
        const next = e.key === "ArrowDown" ? (i + 1) % list.length : e.key === "ArrowUp" ? (i - 1 + list.length) % list.length : -1;
        if (next >= 0) { e.preventDefault(); list[next]?.focus(); }
      }}>
      <button type="button" ref={trigger} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} aria-label={`${label}: ${selected?.name ?? "none"}`} onClick={() => setOpen(!open)}
        className="inline-flex h-10 max-w-full cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-bold shadow-dd-raised-sm aria-expanded:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-dd-accent" /><span className="truncate">{selected?.name ?? "Choose model"}</span><span aria-hidden="true" className="text-dd-muted">▾</span>
      </button>
      {open && <div ref={menu} id={id} role="menu" aria-label={label}
        className={cn("absolute left-0 z-40 grid w-72 max-w-[calc(100vw-24px)] animate-dd-panel gap-1 rounded-2xl border border-dd-line bg-dd-bg p-1.5 shadow-dd-float", side === "top" ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]")}>
        {models.map((m) => (
          <button type="button" role="menuitemradio" tabIndex={-1} key={m.id} aria-checked={m.id === current} disabled={m.disabled} onClick={() => { setCurrent(m.id); close(); }}
            className="grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-xl px-3 py-2.5 text-left enabled:hover:shadow-dd-inset disabled:cursor-not-allowed disabled:opacity-50 aria-checked:text-dd-accent-ink focus-visible:shadow-dd-inset focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dd-accent-ink">
            <span className="flex items-center gap-2 text-[13px] font-bold">{m.name}{m.badge && <span className="rounded-full px-2 py-0.5 text-[10px] text-dd-accent-ink shadow-dd-raised-sm">{m.badge}</span>}</span>
            <span aria-hidden="true" className="row-span-2 font-bold">{m.id === current ? "✓" : ""}</span>
            {m.description && <span className="text-xs text-dd-muted">{m.description}</span>}
          </button>
        ))}
      </div>}
    </div>
  );
}
