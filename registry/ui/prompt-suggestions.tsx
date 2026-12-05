import * as React from "react";
import { cn } from "@/lib/utils";

export interface Suggestion { title: string; description?: string; prompt?: string; icon?: React.ReactNode }
export interface PromptSuggestionsProps {
  items: Suggestion[];
  /** Receives the prompt, or the title when there is no prompt. */
  onSelect: (prompt: string) => void;
  layout?: "chips" | "cards";
  label?: string;
  className?: string;
}

export function PromptSuggestions({ items, onSelect, layout = "chips", label = "Suggested prompts", className }: PromptSuggestionsProps) {
  const cards = layout === "cards";
  return (
    <ul data-slot="dd-prompt-suggestions" aria-label={label} className={cn("w-full text-dd-text", cards ? "grid grid-cols-[repeat(auto-fill,minmax(min(100%,150px),1fr))] gap-4" : "flex flex-wrap justify-center gap-3", className)}>
      {items.map((s, i) => (
        <li key={s.title} style={{ animationDelay: `${i * 60}ms` }} className="flex animate-dd-panel [animation-fill-mode:backwards]">
          <button type="button" onClick={() => onSelect(s.prompt ?? s.title)}
            className={cn("cursor-pointer text-left shadow-dd-raised-sm transition duration-200 ease-dd-out hover:-translate-y-0.5 hover:text-dd-accent-ink active:translate-y-0 active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink", cards ? "grid w-full content-start gap-1.5 rounded-2xl p-4" : "inline-flex items-center gap-2 rounded-full px-4 py-2.5")}>
            {s.icon && <span aria-hidden="true" className="text-dd-accent-ink">{s.icon}</span>}
            <span className="text-[13px] font-bold">{s.title}</span>
            {cards && s.description && <span className="text-xs leading-snug text-dd-muted">{s.description}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}
