"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface TabItem { value: string; label: string; content?: React.ReactNode }
export interface TabsProps {
  items: TabItem[];
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

export function Tabs({ items, label = "Sections", value, defaultValue, onValueChange, className }: TabsProps) {
  const id = React.useId();
  const [current, setCurrent] = useControllable(value, defaultValue ?? items[0]?.value ?? "", onValueChange);
  const list = React.useRef<HTMLDivElement>(null);
  const [pill, setPill] = React.useState({ x: 0, w: 0 });
  const index = Math.max(0, items.findIndex((i) => i.value === current));

  React.useEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const tab = el.querySelectorAll<HTMLElement>('[role="tab"]')[index];
      if (!tab) return;
      setPill({ x: tab.offsetLeft, w: tab.offsetWidth });
      // Keeps the chosen tab visible when the row is wider than its space.
      if (tab.offsetLeft < el.scrollLeft) el.scrollLeft = tab.offsetLeft - 5;
      else if (tab.offsetLeft + tab.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollLeft = tab.offsetLeft + tab.offsetWidth - el.clientWidth + 5;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [index, items.length]);

  const onKey = (e: React.KeyboardEvent) => {
    const last = items.length - 1;
    const next = e.key === "ArrowRight" ? (index === last ? 0 : index + 1) : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    setCurrent(items[next].value);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div data-slot="dd-tabs" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-4 text-dd-text", className)}>
      <div role="tablist" aria-label={label} ref={list} onKeyDown={onKey} className="relative flex max-w-full gap-0.5 justify-self-start overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-2xl p-[5px] shadow-dd-inset [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span aria-hidden="true" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} className="absolute inset-y-[5px] left-0 rounded-xl bg-dd-bg shadow-dd-raised-sm transition-[transform,width] duration-400 ease-dd-spring" />
        {items.map((item, i) => (
          <button type="button" role="tab" key={item.value} id={`${id}-tab-${i}`} aria-controls={item.content !== undefined ? `${id}-panel` : undefined} aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setCurrent(item.value)}
            className="relative shrink-0 cursor-pointer rounded-xl px-3 py-2 text-sm font-semibold text-dd-muted transition-colors sm:px-4 hover:text-dd-accent-ink aria-selected:text-dd-accent-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dd-accent-ink">{item.label}</button>
        ))}
      </div>
      {items[index]?.content !== undefined && (
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`} tabIndex={0} key={current} className="animate-dd-panel rounded-lg text-left text-[15px] leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">{items[index].content}</div>
      )}
    </div>
  );
}
