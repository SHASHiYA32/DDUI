"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface AccordionItem { value: string; title: string; content: React.ReactNode }
export interface AccordionProps { items: AccordionItem[]; multiple?: boolean; defaultOpen?: string[]; className?: string }

export function Accordion({ items, multiple, defaultOpen = [], className }: AccordionProps) {
  const id = React.useId();
  const [open, setOpen] = React.useState<string[]>(defaultOpen);
  const toggle = (v: string) => setOpen((now) => (now.includes(v) ? now.filter((x) => x !== v) : multiple ? [...now, v] : [v]));
  return (
    <div data-slot="dd-accordion" className={cn("grid w-full gap-3.5 text-left text-dd-text", className)}>
      {items.map((item, i) => {
        const isOpen = open.includes(item.value);
        return (
          <div key={item.value} className={cn("rounded-2xl shadow-dd-raised-sm transition-shadow duration-300 ease-dd-out", isOpen && "shadow-dd-inset")}>
            <h3 className="text-[15px]">
              <button type="button" id={`${id}-b${i}`} aria-expanded={isOpen} aria-controls={`${id}-p${i}`} onClick={() => toggle(item.value)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
                {item.title}
                <span aria-hidden="true" className={cn("relative size-3.5 shrink-0 text-dd-accent-ink before:absolute before:left-0 before:top-1.5 before:h-[2.5px] before:w-3.5 before:rounded-sm before:bg-current after:absolute after:left-0 after:top-1.5 after:h-[2.5px] after:w-3.5 after:rounded-sm after:bg-current after:transition-transform after:duration-400 after:ease-dd-spring", isOpen ? "after:rotate-0" : "after:rotate-90")} />
              </button>
            </h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} className={cn("grid transition-[grid-template-rows,visibility] duration-350 ease-dd-out", isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]")}>
              <div className="overflow-hidden"><div className="px-5 pb-4 text-sm leading-relaxed text-dd-muted">{item.content}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
