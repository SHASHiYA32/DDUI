"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface ToastOptions { title: string; description?: string; tone?: "info" | "success" | "warning" | "danger"; duration?: number }
interface Item extends ToastOptions { id: number }

let items: Item[] = [];
let count = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const empty: Item[] = [];
const tones = { info: "text-dd-accent-ink", success: "text-dd-success", warning: "text-dd-warning", danger: "text-dd-danger" };

export function toast(options: ToastOptions) {
  const id = ++count;
  items = [...items.slice(-3), { ...options, id }];
  emit();
  return id;
}
export function dismiss(id: number) { items = items.filter((t) => t.id !== id); emit(); }

function Toast({ item }: { item: Item }) {
  const [paused, setPaused] = React.useState(false);
  const duration = item.duration ?? 4500;
  const left = React.useRef(duration);
  React.useEffect(() => {
    if (paused) return;
    const started = Date.now();
    const timer = setTimeout(() => dismiss(item.id), left.current);
    return () => { clearTimeout(timer); left.current -= Date.now() - started; };
  }, [paused, item.id]);
  const tone = tones[item.tone ?? "info"];
  return (
    <li data-slot="dd-toast" role={item.tone === "danger" ? "alert" : undefined}
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      className="relative flex animate-dd-toast items-start justify-between gap-3 overflow-hidden rounded-2xl border border-dd-line bg-dd-bg py-4 pl-5 pr-4 text-left text-dd-text shadow-dd-float">
      <div>
        <strong className={cn("block text-sm", tone)}>{item.title}</strong>
        {item.description && <span className="block text-[13px] text-dd-muted">{item.description}</span>}
      </div>
      <button type="button" aria-label="Dismiss" onClick={() => dismiss(item.id)} className="cursor-pointer rounded-md text-xl leading-none text-dd-muted focus-visible:outline-2 focus-visible:outline-dd-accent-ink">×</button>
      <i aria-hidden="true" style={{ animationDuration: `${duration}ms`, animationPlayState: paused ? "paused" : "running" }} className={cn("absolute bottom-0 left-0 h-[3px] w-full origin-left animate-dd-countdown bg-current", tone)} />
    </li>
  );
}

/** Render once, near the root of your app. */
export function Toaster({ className }: { className?: string }) {
  const list = React.useSyncExternalStore(subscribe, () => items, () => empty);
  return <ol aria-live="polite" className={cn("fixed bottom-5 right-5 z-[1000] grid w-[min(360px,calc(100vw-40px))] gap-3.5", className)}>{list.map((t) => <Toast key={t.id} item={t} />)}</ol>;
}
