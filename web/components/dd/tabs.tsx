"use client";
import * as React from "react";
import { cx, useControllable } from "./dd-utils";
import "./dd-theme.css";
import "./tabs.css";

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
      if (tab) setPill({ x: tab.offsetLeft, w: tab.offsetWidth });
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
    <div className={cx("dd-tabs", className)}>
      <div className="dd-tabs__list" role="tablist" aria-label={label} ref={list} onKeyDown={onKey}>
        <span className="dd-tabs__pill" aria-hidden="true" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} />
        {items.map((item, i) => (
          <button type="button" role="tab" key={item.value} id={`${id}-tab-${i}`} aria-controls={item.content !== undefined ? `${id}-panel` : undefined} aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setCurrent(item.value)}>{item.label}</button>
        ))}
      </div>
      {items[index]?.content !== undefined && (
        <div className="dd-tabs__panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`} tabIndex={0} key={current}>{items[index].content}</div>
      )}
    </div>
  );
}
