"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./accordion.css";

export interface AccordionItem { value: string; title: string; content: React.ReactNode }
export interface AccordionProps { items: AccordionItem[]; multiple?: boolean; defaultOpen?: string[]; className?: string }

export function Accordion({ items, multiple, defaultOpen = [], className }: AccordionProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState<string[]>(defaultOpen);
  const toggle = (v: string) => setOpen((now) => (now.includes(v) ? now.filter((x) => x !== v) : multiple ? [...now, v] : [v]));
  return (
    <div className={cx("dd-accordion", className)}>
      {items.map((item, i) => {
        const isOpen = open.includes(item.value);
        return (
          <div className="dd-accordion__item" data-open={isOpen || undefined} key={item.value}>
            <h3>
              <button type="button" id={`${id}-b${i}`} aria-expanded={isOpen} aria-controls={`${id}-p${i}`} onClick={() => toggle(item.value)}>
                {item.title}<span className="dd-accordion__sign" aria-hidden="true" />
              </button>
            </h3>
            <div className="dd-accordion__panel" id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`}>
              <div><div className="dd-accordion__body">{item.content}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
