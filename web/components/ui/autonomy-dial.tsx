"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface AutonomyLevel { id: string; label: string; description?: string; allows?: string[]; asks?: string[]; risk?: "low" | "medium" | "high" }
export interface AutonomyDialProps {
  levels: AutonomyLevel[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  label?: string;
  /** Hide the permission list for a compact control. */
  compact?: boolean;
  className?: string;
}

const risks = { low: "text-dd-success", medium: "text-dd-warning", high: "text-dd-danger" };

/** Lets people choose how much an AI agent may do on its own, and shows what that means. */
export function AutonomyDial({ levels, value, defaultValue, onValueChange, label = "Agent autonomy", compact, className }: AutonomyDialProps) {
  const [current, setCurrent] = useControllable(value, defaultValue ?? levels[0]?.id ?? "", onValueChange);
  const index = Math.max(0, levels.findIndex((l) => l.id === current));
  const level = levels[index];
  const group = React.useRef<HTMLDivElement>(null);
  if (!level) return null;
  const tone = risks[level.risk ?? "low"];
  return (
    <div data-slot="dd-autonomy-dial" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3 text-left text-dd-text", className)}>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <strong>{label}</strong>
        {level.risk && <span className={cn("text-xs font-bold", tone)}>{level.risk} risk</span>}
      </div>
      <div ref={group} role="radiogroup" aria-label={label} className="relative grid auto-cols-fr grid-flow-col rounded-2xl p-1.5 shadow-dd-inset"
        onKeyDown={(e) => {
          const step = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
          const next = Math.min(levels.length - 1, Math.max(0, index + step));
          if (!step) return;
          e.preventDefault();
          setCurrent(levels[next].id);
          group.current?.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
        }}>
        {/* The fill grows with the level, so more freedom looks like more. */}
        <span aria-hidden="true" style={{ width: `calc((100% - 12px) * ${(index + 1) / levels.length})` }} className={cn("absolute inset-y-1.5 left-1.5 rounded-xl bg-current opacity-15 transition-[width] duration-400 ease-dd-spring", tone)} />
        {levels.map((l, i) => (
          <button type="button" role="radio" key={l.id} aria-checked={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setCurrent(l.id)}
            className="relative min-w-0 cursor-pointer break-words rounded-xl px-1.5 py-2.5 text-xs font-bold text-dd-muted transition duration-200 aria-checked:bg-dd-bg aria-checked:text-dd-text aria-checked:shadow-dd-raised-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-dd-accent-ink sm:text-[13px]">{l.label}</button>
        ))}
      </div>
      {!compact && (
        <div key={level.id} aria-live="polite" className="grid animate-dd-panel gap-2.5 rounded-2xl p-4 text-[13px] shadow-dd-raised-sm">
          {level.description && <p className="m-0 text-dd-muted">{level.description}</p>}
          {([["Does on its own", level.allows, "✓", "text-dd-success"], ["Asks you first", level.asks, "?", "text-dd-warning"]] as const).map(([title, list, mark, color]) => !!list?.length && (
            <div key={title}>
              <span className="text-xs font-bold">{title}</span>
              <ul className="m-0 grid list-none gap-1 p-0 pt-1">
                {list.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className={cn("w-3 shrink-0 font-extrabold", color)}>{mark}</span>{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
