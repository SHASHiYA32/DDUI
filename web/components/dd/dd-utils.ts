import * as React from "react";

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

/** Works both controlled (value) and uncontrolled (defaultValue). */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = (next: T) => {
    if (value === undefined) setInner(next);
    if (next !== current) onChange?.(next);
  };
  return [current, set] as const;
}

/** Calls close when a pointer goes down outside the element. */
export function useOutside(ref: React.RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  const latest = React.useRef(close);
  latest.current = close;
  React.useEffect(() => {
    if (!open) return;
    const handle = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) latest.current(); };
    document.addEventListener("pointerdown", handle);
    return () => document.removeEventListener("pointerdown", handle);
  }, [open, ref]);
}
