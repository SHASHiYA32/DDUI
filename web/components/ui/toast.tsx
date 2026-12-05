"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export type ToastTone = "info" | "success" | "warning" | "danger";
export type ToastPosition = "top-left" | "top-center" | "top-right" | "center" | "bottom-left" | "bottom-center" | "bottom-right";
export interface ToastButton { label: string; onClick?: () => void }
export interface ToastOptions {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** Milliseconds on screen. Infinity keeps it until closed. */
  duration?: number;
  position?: ToastPosition;
  /** Shows a spinner and keeps the toast open. */
  loading?: boolean;
  /** The main button. The toast closes after it. */
  action?: ToastButton;
  cancel?: ToastButton;
  /** Replace the tone icon, or pass false to remove it. */
  icon?: React.ReactNode | false;
  /** soft is the default, solid fills the card with the accent gradient. */
  variant?: "soft" | "solid";
  /** Countdown bar along the bottom. */
  progress?: boolean;
  dismissible?: boolean;
  /** Reusing an id replaces that toast, which prevents duplicates. */
  id?: string | number;
  /** Draw the whole body yourself. */
  content?: (close: () => void) => React.ReactNode;
  onDismiss?: () => void;
  className?: string;
}
export interface ToastConfirmOptions extends Omit<ToastOptions, "action" | "cancel" | "loading" | "duration" | "content"> { confirmLabel?: string; cancelLabel?: string }

interface Item extends ToastOptions { id: string | number; version: number; leaving?: boolean; asking?: boolean }

let items: Item[] = [];
let count = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const empty: Item[] = [];
const sticky = (t: ToastOptions) => t.loading || t.duration === Infinity || t.duration === 0;

function show(options: ToastOptions | string, extra?: Partial<Item>) {
  const next = { ...(typeof options === "string" ? { title: options } : options), ...extra };
  const id = next.id ?? `dd-${++count}`;
  const old = items.find((t) => t.id === id && !t.leaving);
  const item: Item = { ...next, id, version: ++count };
  items = old ? items.map((t) => (t === old ? item : t)) : [...items.filter((t) => t.id !== id), item];
  emit();
  return id;
}

/** Closes one toast, or all of them when no id is given. */
export function dismiss(id?: string | number) {
  const closing = items.filter((t) => !t.leaving && (id === undefined || t.id === id));
  if (!closing.length) return;
  items = items.map((t) => (closing.includes(t) ? { ...t, leaving: true } : t));
  emit();
  closing.forEach((t) => t.onDismiss?.());
  setTimeout(() => { items = items.filter((t) => !(t.leaving && closing.some((c) => c.version === t.version))); emit(); }, 220);
}

function update(id: string | number, changes: Partial<ToastOptions>) {
  const old = items.find((t) => t.id === id && !t.leaving);
  if (old) show({ ...old, ...changes, id });
}

type Rest = Omit<ToastOptions, "title" | "tone">;
const toned = (tone: ToastTone) => (title: string, options?: Rest) => show({ ...options, title, tone });

export const toast = Object.assign((options: ToastOptions | string) => show(options), {
  info: toned("info"),
  success: toned("success"),
  warning: toned("warning"),
  error: toned("danger"),
  loading: (title: string, options?: Rest) => show({ ...options, title, loading: true }),
  update,
  dismiss,
  /** Follows a promise: loading, then success or error in the same toast. */
  promise<T>(work: Promise<T>, messages: { loading: string; success: string | ((value: T) => string); error: string | ((reason: unknown) => string) }, options?: Rest) {
    const id = show({ ...options, title: messages.loading, loading: true });
    const settle = (title: string, tone: ToastTone) => show({ ...options, id, title, tone });
    work.then(
      (value) => settle(typeof messages.success === "function" ? messages.success(value) : messages.success, "success"),
      (reason) => settle(typeof messages.error === "function" ? messages.error(reason) : messages.error, "danger"),
    );
    return work;
  },
  /** Asks a question and resolves true or false. Closing it counts as false. */
  confirm({ confirmLabel = "Confirm", cancelLabel = "Cancel", ...options }: ToastConfirmOptions) {
    return new Promise<boolean>((resolve) => {
      let answer = false;
      show({
        ...options, duration: Infinity,
        action: { label: confirmLabel, onClick: () => { answer = true; } },
        cancel: { label: cancelLabel },
        onDismiss: () => { options.onDismiss?.(); resolve(answer); },
      }, { asking: true });
    });
  },
});

const tones: Record<ToastTone, string> = { info: "text-dd-accent-ink", success: "text-dd-success", warning: "text-dd-warning", danger: "text-dd-danger" };
const marks: Record<ToastTone, string> = { info: "i", success: "✓", warning: "!", danger: "×" };

const places: Record<ToastPosition, { box: string; from: string }> = {
  "top-left": { box: "left-5 top-5", from: "starting:-translate-x-10" },
  "top-center": { box: "left-1/2 top-5 -translate-x-1/2", from: "starting:-translate-y-10" },
  "top-right": { box: "right-5 top-5", from: "starting:translate-x-10" },
  center: { box: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", from: "starting:scale-90" },
  "bottom-left": { box: "bottom-5 left-5", from: "starting:-translate-x-10" },
  "bottom-center": { box: "bottom-5 left-1/2 -translate-x-1/2", from: "starting:translate-y-10" },
  "bottom-right": { box: "bottom-5 right-5", from: "starting:translate-x-10" },
};

function Toast({ item, from, duration, closeButton }: { item: Item; from: string; duration: number; closeButton: boolean }) {
  const titleId = React.useId();
  const [paused, setPaused] = React.useState(false);
  const total = item.loading ? Infinity : item.duration ?? duration;
  const timed = Number.isFinite(total) && total > 0;
  const left = React.useRef({ version: item.version, ms: total });
  if (left.current.version !== item.version) left.current = { version: item.version, ms: total };

  React.useEffect(() => {
    if (paused || !timed || item.leaving) return;
    const budget = left.current;
    const started = Date.now();
    const timer = setTimeout(() => dismiss(item.id), budget.ms);
    return () => { clearTimeout(timer); budget.ms -= Date.now() - started; };
  }, [paused, timed, item.id, item.version, item.leaving]);

  const tone = item.tone ?? "info";
  const solid = item.variant === "solid";
  const close = () => dismiss(item.id);
  const press = (b: ToastButton) => { b.onClick?.(); close(); };
  const button = "h-8 cursor-pointer rounded-[10px] px-3.5 text-[13px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

  return (
    <li data-slot="dd-toast" data-tone={tone} role={item.leaving ? undefined : item.asking ? "alertdialog" : tone === "danger" ? "alert" : undefined} aria-hidden={item.leaving || undefined} aria-labelledby={item.asking ? titleId : undefined}
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") close(); }}
      className={cn("pointer-events-auto relative overflow-hidden rounded-2xl border border-dd-line text-left shadow-dd-float transition-[opacity,translate,scale] duration-300 ease-dd-spring starting:opacity-0", from,
        solid ? "bg-[image:var(--dd-fill)] text-dd-on-accent" : "bg-dd-bg text-dd-text", item.leaving && "pointer-events-none scale-95 opacity-0", item.className)}>
      {item.content ? item.content(close) : (
        <div className="flex items-start gap-3 p-4">
          {item.loading ? (
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full shadow-dd-inset"><i className={cn("size-4 animate-dd-spin rounded-full border-2 border-current border-r-transparent", !solid && "text-dd-accent-ink")} /></span>
          ) : item.icon !== false && (
            <span key={tone} aria-hidden="true" className={cn("grid size-8 shrink-0 animate-dd-pop place-items-center rounded-full text-sm font-extrabold shadow-dd-inset", !solid && tones[tone])}>{item.icon ?? marks[tone]}</span>
          )}
          <div className="min-w-0 flex-1 self-center break-words">
            <strong id={titleId} className="block text-sm">{item.title}</strong>
            {item.description && <span className={cn("block text-[13px]", !solid && "text-dd-muted")}>{item.description}</span>}
            {(item.action || item.cancel) && (
              <div className="mt-3 flex flex-wrap gap-2.5">
                {item.action && <button type="button" onClick={() => press(item.action!)} className={cn(button, solid ? "bg-dd-bg text-dd-text" : tone === "danger" ? "text-dd-danger shadow-dd-raised-sm active:shadow-dd-inset" : "bg-[image:var(--dd-fill)] text-dd-on-accent")}>{item.action.label}</button>}
                {/* A question takes focus on the safe choice. */}
                {item.cancel && <button type="button" autoFocus={item.asking} onClick={() => press(item.cancel!)} className={cn(button, solid ? "border border-current" : "text-dd-muted shadow-dd-raised-sm active:shadow-dd-inset")}>{item.cancel.label}</button>}
              </div>
            )}
          </div>
          {(item.dismissible ?? closeButton) && <button type="button" aria-label="Dismiss" onClick={close} className={cn("cursor-pointer rounded-md px-1 text-xl leading-none focus-visible:outline-2 focus-visible:outline-current", !solid && "text-dd-muted")}>×</button>}
        </div>
      )}
      {timed && (item.progress ?? true) && <i key={item.version} aria-hidden="true" style={{ animationDuration: `${total}ms`, animationPlayState: paused ? "paused" : "running" }} className={cn("absolute bottom-0 left-0 h-[3px] w-full origin-left animate-dd-countdown bg-current", !solid && tones[tone])} />}
    </li>
  );
}

export interface ToasterProps {
  /** Where toasts appear unless they name their own position. */
  position?: ToastPosition;
  /** Most toasts shown at one position. */
  max?: number;
  duration?: number;
  closeButton?: boolean;
  className?: string;
}

/** Render once, near the root of your app. */
export function Toaster({ position = "bottom-right", max = 4, duration = 4500, closeButton = true, className }: ToasterProps) {
  const list = React.useSyncExternalStore(subscribe, () => items, () => empty);
  // The oldest toasts beyond the limit are closed, so they never come back later.
  React.useEffect(() => {
    const seen: Partial<Record<ToastPosition, number>> = {};
    [...list].reverse().forEach((t) => {
      if (t.leaving || sticky(t)) return;
      const place = t.position ?? position;
      seen[place] = (seen[place] ?? 0) + 1;
      if (seen[place]! > max) dismiss(t.id);
    });
  }, [list, position, max]);

  return (
    <>
      {(Object.keys(places) as ToastPosition[]).map((place) => {
        // Questions and loading toasts do not count towards the limit.
        const visible = list.filter((t) => (t.position ?? position) === place);
        if (place.startsWith("top")) visible.reverse();
        return (
          <ol key={place} data-position={place} aria-live="polite" className={cn("pointer-events-none fixed z-[1000] grid max-h-[calc(100dvh-40px)] w-[min(370px,calc(100vw-40px))] gap-3.5", places[place].box, className)}>
            {visible.map((t) => <Toast key={t.id} item={t} from={places[place].from} duration={duration} closeButton={closeButton} />)}
          </ol>
        );
      })}
    </>
  );
}
