"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

export const accents = [
  "indigo",
  "ocean",
  "emerald",
  "coral",
  "violet",
] as const;

const subscribe = (notify: () => void) => {
  const watcher = new MutationObserver(notify);
  watcher.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-mode", "data-accent"],
  });
  return () => watcher.disconnect();
};
const useAttr = (name: "mode" | "accent", fallback: string) =>
  React.useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset[name] ?? fallback,
    () => fallback,
  );

function apply(name: "mode" | "accent", value: string) {
  document.documentElement.dataset[name] = value;
  try {
    localStorage.setItem(`dd-${name}`, value);
  } catch {}
}

export function Accents() {
  const accent = useAttr("accent", "indigo");
  return (
    <div className="accents" role="group" aria-label="Color theme">
      {accents.map((a) => (
        <button
          type="button"
          key={a}
          data-swatch={a}
          aria-label={`${a} theme`}
          title={a}
          aria-pressed={accent === a}
          onClick={() => apply("accent", a)}
        />
      ))}
    </div>
  );
}

export function ModeToggle() {
  const mode = useAttr("mode", "light");
  const dark = mode === "dark";
  const mask = React.useId();
  return (
    <Tooltip
      contentClassName="left-auto right-0 translate-x-0"
      side="bottom"
      content={dark ? "Switch to light" : "Switch to dark"}
    >
      <Button
        size="icon"
        aria-label="Dark mode"
        aria-pressed={dark}
        onClick={() => apply("mode", dark ? "light" : "dark")}
      >
        <svg
          className="mode-icon"
          data-dark={dark || undefined}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <mask id={mask}>
            <rect width="24" height="24" fill="#fff" />
            <circle
              className="mode-icon__bite"
              cx="17"
              cy="7"
              r="7"
              fill="#000"
            />
          </mask>
          <circle
            className="mode-icon__body"
            cx="12"
            cy="12"
            r="9"
            mask={`url(#${mask})`}
          />
          <path
            className="mode-icon__rays"
            d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"
          />
        </svg>
      </Button>
    </Tooltip>
  );
}
