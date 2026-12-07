"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-word{from{opacity:0;transform:translateY(55%);filter:blur(8px)}to{opacity:1;transform:none;filter:blur(0)}}
@media (prefers-reduced-motion:reduce){.dd-fx-word{animation:none!important}}`;

/** Swaps through a list of words in place. The box is as wide as the longest word, so nothing around it jumps. */
export function WordRotate({ words, interval = 2400, className }: { words: string[]; interval?: number; className?: string }) {
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);
  return (
    <span data-slot="dd-word-rotate" className={cn("inline-grid", className)}>
      <style>{css}</style>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, i) => (
        <span key={w} aria-hidden="true" className={cn("dd-fx-word [grid-area:1/1]", i !== index && "invisible")} style={i === index ? { animation: "dd-fx-word 600ms var(--dd-ease, ease-out) backwards" } : undefined}>{w}</span>
      ))}
    </span>
  );
}
