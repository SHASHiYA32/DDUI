"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface CommandItem { id: string; label: string; group?: string; keywords?: string; shortcut?: string; onSelect: () => void }
export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  /** Letter that toggles the palette with Ctrl or Command. Pass false to turn off. */
  hotkey?: string | false;
  placeholder?: string;
  className?: string;
}

export function CommandPalette({ open, onOpenChange, items, hotkey = "k", placeholder = "Type a command", className }: CommandPaletteProps) {
  const id = React.useId();
  const ref = React.useRef<HTMLDialogElement>(null);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = items.filter((i) => words.every((w) => `${i.label} ${i.group ?? ""} ${i.keywords ?? ""}`.toLowerCase().includes(w)));
  const groups = [...new Set(found.map((i) => i.group ?? ""))];
  const ordered = groups.flatMap((g) => found.filter((i) => (i.group ?? "") === g));

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) { setQuery(""); setActive(0); el.showModal(); }
    if (!open && el.open) el.close();
  }, [open]);

  React.useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === hotkey.toLowerCase()) { e.preventDefault(); onOpenChange(!open); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [hotkey, open, onOpenChange]);

  React.useEffect(() => { document.getElementById(`${id}-o${active}`)?.scrollIntoView({ block: "nearest" }); }, [active, id]);

  const run = (item?: CommandItem) => { if (!item) return; onOpenChange(false); item.onSelect(); };

  return (
    <dialog ref={ref} data-slot="dd-command-palette" aria-label="Command palette"
      onClose={() => { if (open) onOpenChange(false); }} onClick={(e) => { if (e.target === e.currentTarget) onOpenChange(false); }}
      className={cn("mx-auto mt-[12vh] w-[min(560px,calc(100vw-32px))] -translate-y-3 scale-95 rounded-3xl border border-dd-line bg-dd-bg p-0 text-dd-text opacity-0 shadow-dd-float transition-all transition-discrete duration-250 ease-dd-spring backdrop:bg-slate-950/50 backdrop:backdrop-blur-[5px] open:translate-y-0 open:scale-100 open:opacity-100 starting:open:-translate-y-3 starting:open:scale-95 starting:open:opacity-0", className)}>
      <div className="grid gap-3 p-3 text-left">
        <input autoFocus role="combobox" aria-expanded="true" aria-controls={`${id}-list`} aria-activedescendant={ordered[active] ? `${id}-o${active}` : undefined} aria-label="Search commands" placeholder={placeholder} value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (ordered.length) setActive((active + (e.key === "ArrowDown" ? 1 : -1) + ordered.length) % ordered.length); }
            if (e.key === "Enter") { e.preventDefault(); run(ordered[active]); }
            if (e.key === "Escape") { e.preventDefault(); onOpenChange(false); }
          }}
          className="h-12 w-full rounded-2xl bg-transparent px-4 text-base shadow-dd-inset outline-hidden placeholder:text-dd-muted" />
        <div role="listbox" id={`${id}-list`} aria-label="Commands" className="max-h-[min(320px,50vh)] overflow-auto p-1">
          {groups.map((g) => (
            <div key={g} role="group" aria-label={g || "Commands"}>
              {g && <div aria-hidden="true" className="px-3 pb-1 pt-3 text-xs font-bold text-dd-muted">{g}</div>}
              {ordered.map((item, i) => (item.group ?? "") !== g ? null : (
                <div key={item.id} role="option" id={`${id}-o${i}`} aria-selected={i === active} onPointerMove={() => setActive(i)} onClick={() => run(item)}
                  className={cn("flex cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-sm font-medium transition-shadow", i === active && "text-dd-accent-ink shadow-dd-raised-sm")}>
                  {item.label}{item.shortcut && <kbd className="font-sans text-xs text-dd-muted">{item.shortcut}</kbd>}
                </div>
              ))}
            </div>
          ))}
        </div>
        {ordered.length === 0 && <p role="status" className="pb-5 text-center text-sm text-dd-muted">No command matches “{query}”.</p>}
      </div>
    </dialog>
  );
}
