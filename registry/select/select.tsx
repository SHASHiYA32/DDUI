"use client";
import * as React from "react";
import { cx, useControllable, useOutside } from "./dd-utils";
import "./dd-theme.css";
import "./select.css";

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
    <div className={cx("dd-select", className)} ref={root} data-open={open || undefined}>
      <span className="dd-select__label" id={`${id}-l`}>{label}</span>
      <button type="button" role="combobox" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-labelledby={`${id}-l`} aria-activedescendant={open ? `${id}-o${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey} onBlur={() => setOpen(false)}>
        <span data-empty={!selected || undefined}>{selected?.label ?? placeholder}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <ul role="listbox" id={`${id}-list`} aria-labelledby={`${id}-l`}>
        {options.map((o, i) => (
          <li role="option" key={o.value} id={`${id}-o${i}`} aria-selected={o.value === current} data-active={i === active || undefined}
            onPointerDown={(e) => e.preventDefault()} onPointerMove={() => setActive(i)} onClick={() => pick(i)}>{o.label}</li>
        ))}
      </ul>
      {name && <input type="hidden" name={name} value={current} />}
    </div>
  );
}
