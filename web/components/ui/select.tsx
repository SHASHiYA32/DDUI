"use client";
import * as React from "react";
import { useControllable, useOutside } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface SelectOption { value: string; label: string }
export interface SelectProps {
  label: string;
  options: SelectOption[];
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  className?: string;
}

export function Select({ label, options, placeholder = "Choose one", value, defaultValue = "", onValueChange, name, disabled, className }: SelectProps) {
  const id = React.useId();
  const root = React.useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const typed = React.useRef({ text: "", at: 0 });
  const selected = options.find((o) => o.value === current);
  useOutside(root, open, () => setOpen(false));

  React.useEffect(() => {
    if (open) document.getElementById(`${id}-o${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  const show = () => { setActive(Math.max(0, options.findIndex((o) => o.value === current))); setOpen(true); };
  const pick = (i: number) => { if (options[i]) setCurrent(options[i].value); setOpen(false); };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") { if (open) pick(active); return; }
    if (e.key === "Escape") { if (open) { e.preventDefault(); setOpen(false); } return; }
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (!open) return show();
      if (e.key === "Enter" || e.key === " ") return pick(active);
      const last = options.length - 1;
      setActive(e.key === "Home" ? 0 : e.key === "End" ? last : e.key === "ArrowDown" ? Math.min(last, active + 1) : Math.max(0, active - 1));
      return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (i >= 0) { if (!open) setOpen(true); setActive(i); }
    }
  };

  return (
    <div ref={root} data-slot="dd-select" className={cn("relative grid w-full grid-cols-[minmax(0,1fr)] gap-2 text-left text-dd-text", className)}>
      <span id={`${id}-l`} className="text-sm font-semibold">{label}</span>
      <button type="button" role="combobox" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-labelledby={`${id}-l`} aria-activedescendant={open ? `${id}-o${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey} onBlur={() => setOpen(false)}
        className="flex h-12 cursor-pointer items-center justify-between gap-3 rounded-[14px] bg-dd-bg px-4 text-left text-[15px] shadow-dd-raised-sm aria-expanded:shadow-dd-inset disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
        <span className={cn(!selected && "text-dd-muted")}>{selected?.label ?? placeholder}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-[18px] fill-none stroke-current stroke-[2.5] transition-transform duration-400 ease-dd-spring [stroke-linecap:round] [stroke-linejoin:round]", open && "rotate-180")}><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <ul role="listbox" id={`${id}-list`} aria-labelledby={`${id}-l`}
        className={cn("absolute inset-x-0 top-[calc(100%+10px)] z-40 max-h-60 origin-top overflow-auto rounded-2xl border border-dd-line bg-dd-bg p-1.5 shadow-dd-float transition-all duration-200 ease-dd-spring", open ? "visible scale-100 opacity-100" : "invisible -translate-y-2 scale-95 opacity-0")}>
        {options.map((o, i) => (
          <li role="option" key={o.value} id={`${id}-o${i}`} aria-selected={o.value === current}
            onPointerDown={(e) => e.preventDefault()} onPointerMove={() => setActive(i)} onClick={() => pick(i)}
            className={cn("flex cursor-pointer justify-between rounded-[11px] px-3 py-2.5 text-sm aria-selected:font-bold aria-selected:text-dd-accent-ink aria-selected:after:content-['✓']", i === active && "shadow-dd-inset")}>{o.label}</li>
        ))}
      </ul>
      {name && <input type="hidden" name={name} value={current} />}
    </div>
  );
}
