"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface StreamingTextProps {
  /** The text so far. Keep appending to it as chunks arrive. */
  text: string;
  /** Shows the caret while more text is expected. */
  streaming?: boolean;
  /** Types the text out at a steady pace instead of jumping chunk by chunk. */
  smooth?: boolean;
  /** Characters per second when smooth. */
  speed?: number;
  onDone?: () => void;
  className?: string;
}

export function StreamingText({ text, streaming, smooth = true, speed = 90, onDone, className }: StreamingTextProps) {
  const [count, setCount] = React.useState(smooth ? 0 : text.length);
  const position = React.useRef(count);
  const done = React.useRef(onDone);
  done.current = onDone;

  const latest = React.useRef(text);
  latest.current = text;
  const pending = smooth && count !== text.length;

  const [still, setStill] = React.useState(false);
  React.useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const live = React.useRef(false);
  if (streaming) live.current = true;

  const stillLength = still ? text.length : 0;

  // One loop runs while text is waiting, so very fast chunks never restart it.
  React.useEffect(() => {
    if (!smooth) return;
    if (still) {
      position.current = latest.current.length;
      setCount(position.current);
      return;
    }
    if (!pending) return;
    let frame = 0, last = performance.now();
    const step = (now: number) => {
      const full = latest.current.length;
      if (position.current > full) position.current = 0;
      // For live streams it speeds up when behind, so a fast model is never held back.
      const rate = live.current ? Math.max(speed, (full - position.current) * 3) : speed;
      position.current = Math.min(full, position.current + (Math.max(0, now - last) / 1000) * rate);
      last = now;
      setCount(Math.floor(position.current));
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [pending, smooth, speed, still, stillLength]);

  const shown = smooth ? count : text.length;
  const complete = !streaming && shown >= text.length;
  React.useEffect(() => { if (complete && text) done.current?.(); }, [complete, text]);

  return (
    <span data-slot="dd-streaming-text" aria-busy={!complete} className={cn("whitespace-pre-wrap break-words", className)}>
      <span aria-hidden={!complete}>{text.slice(0, shown)}</span>
      {!complete && <span aria-hidden="true" className="ml-0.5 inline-block h-[1.1em] w-[3px] animate-pulse rounded-full bg-dd-accent align-text-bottom" />}
    </span>
  );
}
