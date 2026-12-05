import * as React from "react";
import { cn } from "@/lib/utils";

export interface Step { title: string; description?: string }
export interface StepperProps {
  steps: Step[];
  /** Index of the active step. Use steps.length when everything is done. */
  current: number;
  /** When set, finished steps become buttons. */
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Stepper({ steps, current, onStepClick, className }: StepperProps) {
  return (
    <ol data-slot="dd-stepper" className={cn("grid w-full text-left text-dd-text", className)}>
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        const dot = cn("relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-dd-bg text-sm font-bold transition duration-300 ease-dd-spring", done ? "bg-[image:var(--dd-fill)] text-dd-on-accent shadow-dd-raised-sm" : active ? "scale-110 text-dd-accent-ink shadow-dd-inset" : "text-dd-muted shadow-dd-raised-sm");
        const mark = done ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-3 [stroke-linecap:round] [stroke-linejoin:round]"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" className="animate-dd-draw [stroke-dasharray:1]" /></svg>
        ) : i + 1;
        return (
          <li key={step.title} aria-current={active ? "step" : undefined} className="relative flex gap-4 pb-7 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-0 left-[18px] top-10 w-1 overflow-hidden rounded-full shadow-dd-inset">
                <span className={cn("block w-full bg-dd-accent transition-[height] duration-500 ease-dd-out", done ? "h-full" : "h-0")} />
              </span>
            )}
            {done && onStepClick ? (
              <button type="button" aria-label={`Go back to ${step.title}`} onClick={() => onStepClick(i)} className={cn(dot, "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink")}>{mark}</button>
            ) : <span className={dot}>{mark}</span>}
            <div className="pt-2">
              <strong className={cn("block text-[15px] leading-snug", !done && !active && "text-dd-muted")}>{step.title}{done && <span className="sr-only"> (completed)</span>}</strong>
              {step.description && <span className="block text-[13px] text-dd-muted">{step.description}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
