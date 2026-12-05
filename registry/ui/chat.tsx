"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface ChatProps extends React.HTMLAttributes<HTMLDivElement> { label?: string }

/** A scroll area that follows new content until the reader scrolls up. */
export function Chat({ label = "Conversation", className, children, ...props }: ChatProps) {
  const view = React.useRef<HTMLDivElement>(null);
  const inner = React.useRef<HTMLDivElement>(null);
  const pinned = React.useRef(true);
  const [away, setAway] = React.useState(false);
  const toEnd = (smooth?: boolean) => view.current?.scrollTo({ top: view.current.scrollHeight, behavior: smooth ? "smooth" : "auto" });

  React.useEffect(() => {
    const content = inner.current;
    if (!content) return;
    const ro = new ResizeObserver(() => { if (pinned.current) toEnd(); });
    ro.observe(content);
    return () => ro.disconnect();
  }, []);

  return (
    <div data-slot="dd-chat" {...props} className={cn("relative flex h-96 w-full min-h-0 flex-col rounded-3xl bg-dd-bg text-dd-text shadow-dd-inset", className)}>
      <div ref={view} role="log" aria-label={label} tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
          setAway(!pinned.current);
        }}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-3xl focus-visible:outline-2 focus-visible:outline-dd-accent-ink">
        <div ref={inner} className="grid grid-cols-[minmax(0,1fr)] gap-5 p-5">{children}</div>
      </div>
      {away && (
        <button type="button" onClick={() => { pinned.current = true; toEnd(true); }} className="absolute bottom-3 left-1/2 -translate-x-1/2 animate-dd-panel cursor-pointer rounded-full border border-dd-line bg-dd-bg px-4 py-2 text-xs font-bold shadow-dd-float focus-visible:outline-2 focus-visible:outline-dd-accent-ink">Jump to latest ↓</button>
      )}
    </div>
  );
}

export interface ChatMessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  from: "user" | "assistant" | "system";
  name?: string;
  avatar?: React.ReactNode;
  time?: string;
  /** Shown under the message, for example MessageActions. */
  footer?: React.ReactNode;
}

export function ChatMessage({ from, name, avatar, time, footer, className, children, ...props }: ChatMessageProps) {
  if (from === "system") return <div data-slot="dd-chat-message" {...props} className={cn("animate-dd-panel justify-self-center text-center text-xs text-dd-muted", className)}>{children}</div>;
  const user = from === "user";
  const who = name ?? (user ? "You" : "Assistant");
  return (
    <div data-slot="dd-chat-message" {...props} className={cn("flex min-w-0 animate-dd-panel items-start gap-3 text-left", user && "flex-row-reverse", className)}>
      <span aria-hidden="true" className={cn("grid size-9 shrink-0 place-items-center overflow-hidden rounded-full text-xs font-extrabold shadow-dd-raised-sm", user ? "text-dd-accent-ink" : "bg-[image:var(--dd-fill)] text-dd-on-accent")}>{avatar ?? (user ? "You" : "AI")}</span>
      <div className={cn("grid min-w-0 max-w-[85%] gap-2", user ? "justify-items-end" : "justify-items-start")}>
        <span className="text-xs text-dd-muted"><strong className="font-bold">{who}</strong>{time && ` ${time}`}</span>
        <div className={cn("max-w-full break-words rounded-[20px] px-4 py-3 text-sm leading-relaxed", user ? "rounded-tr-md text-dd-accent-ink shadow-dd-inset" : "rounded-tl-md shadow-dd-raised-sm")}>{children}</div>
        {footer}
      </div>
    </div>
  );
}
