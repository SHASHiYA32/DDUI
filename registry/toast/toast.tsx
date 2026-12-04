"use client";
import * as React from "react";
import "./dd-theme.css";
import "./toast.css";

export interface ToastOptions { title: string; description?: string; tone?: "info" | "success" | "warning" | "danger"; duration?: number }
interface Item extends ToastOptions { id: number }

let items: Item[] = [];
let count = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const empty: Item[] = [];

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
  return (
    <li className="dd-toast" data-tone={item.tone ?? "info"} data-paused={paused || undefined} role={item.tone === "danger" ? "alert" : undefined}
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div><strong>{item.title}</strong>{item.description && <span>{item.description}</span>}</div>
      <button type="button" aria-label="Dismiss" onClick={() => dismiss(item.id)}>×</button>
      <i style={{ animationDuration: `${duration}ms` }} aria-hidden="true" />
    </li>
  );
}

/** Render once, near the root of your app. */
export function Toaster() {
  const list = React.useSyncExternalStore(subscribe, () => items, () => empty);
  return <ol className="dd-toaster" aria-live="polite">{list.map((t) => <Toast key={t.id} item={t} />)}</ol>;
}
