"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  lineNumbers?: boolean;
  /** Line numbers to highlight, starting at 1. */
  highlight?: number[];
  /** Hides the copy button until the code has finished arriving. */
  streaming?: boolean;
  className?: string;
}

export function CodeBlock({ code, language, filename, lineNumbers, highlight = [], streaming, className }: CodeBlockProps) {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle");
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setState("copied"); }
    catch { setState("failed"); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  };
  const title = filename ?? language ?? "Code";
  return (
    <figure data-slot="dd-code-block" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-2 rounded-2xl bg-dd-bg p-2 text-left text-dd-text shadow-dd-raised-sm", className)}>
      <figcaption className="flex items-center justify-between gap-3 pl-3">
        <span className="truncate text-xs font-bold text-dd-muted">{title}{filename && language ? ` (${language})` : ""}</span>
        {streaming ? <span className="animate-pulse py-1.5 pr-2 text-xs font-bold text-dd-accent-ink">Writing…</span> : (
          <button type="button" onClick={copy} aria-live="polite" className={cn("cursor-pointer rounded-[10px] px-3 py-1.5 text-xs font-bold shadow-dd-raised-sm active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink", state === "copied" && "text-dd-success")}>
            {state === "copied" ? "✓ Copied" : state === "failed" ? "Select to copy" : "Copy"}
          </button>
        )}
      </figcaption>
      <pre tabIndex={0} aria-label={title} className="max-h-80 overflow-auto rounded-xl py-3 font-mono text-[13px] leading-relaxed shadow-dd-inset focus-visible:outline-2 focus-visible:outline-dd-accent-ink">
        <code className="block w-max min-w-full">
          {code.replace(/\n$/, "").split("\n").map((line, i) => (
            <span key={i} className={cn("flex px-3", highlight.includes(i + 1) && "bg-dd-accent/15")}>
              {lineNumbers && <span aria-hidden="true" className="mr-4 w-6 shrink-0 select-none text-right text-dd-muted">{i + 1}</span>}
              <span className="whitespace-pre">{line || " "}{"\n"}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
