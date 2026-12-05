"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface PromptInputProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSubmit: (text: string, files: File[]) => void;
  /** While true the send button becomes a stop button. */
  loading?: boolean;
  onStop?: () => void;
  placeholder?: string;
  label?: string;
  allowFiles?: boolean;
  accept?: string;
  maxLength?: number;
  disabled?: boolean;
  /** Extra controls on the bottom row, such as a model picker. */
  toolbar?: React.ReactNode;
  className?: string;
}

const round = "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full transition duration-200 ease-dd-spring enabled:active:scale-90 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink";

export function PromptInput({ value, defaultValue = "", onValueChange, onSubmit, loading, onStop, placeholder = "Ask anything", label = "Message", allowFiles, accept, maxLength, disabled, toolbar, className }: PromptInputProps) {
  const [text, setText] = useControllable(value, defaultValue, onValueChange);
  const [files, setFiles] = React.useState<File[]>([]);
  const area = React.useRef<HTMLTextAreaElement>(null);
  const picker = React.useRef<HTMLInputElement>(null);
  const ready = !disabled && !loading && (text.trim().length > 0 || files.length > 0);

  React.useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const send = () => {
    if (!ready) return;
    onSubmit(text.trim(), files);
    setText("");
    setFiles([]);
    area.current?.focus();
  };

  return (
    <form data-slot="dd-prompt-input" onSubmit={(e) => { e.preventDefault(); send(); }}
      className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-2 rounded-[28px] bg-dd-bg p-3 text-left text-dd-text shadow-dd-raised", disabled && "opacity-60", className)}>
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2 px-1">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex max-w-full animate-dd-pop items-center gap-2 rounded-xl py-1.5 pl-3 pr-1.5 text-xs font-semibold shadow-dd-raised-sm">
              <span className="max-w-40 truncate">{f.name}</span>
              <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))} className="grid size-5 cursor-pointer place-items-center rounded-md text-dd-muted hover:text-dd-danger focus-visible:outline-2 focus-visible:outline-dd-accent-ink">×</button>
            </li>
          ))}
        </ul>
      )}
      <textarea ref={area} rows={1} aria-label={label} placeholder={placeholder} value={text} maxLength={maxLength} disabled={disabled} onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          // isComposing keeps Enter free for input methods such as Japanese or Chinese.
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); }
        }}
        className="max-h-52 w-full resize-none rounded-2xl bg-transparent px-4 py-3 text-base leading-normal shadow-dd-inset outline-hidden placeholder:text-dd-muted focus:ring-2 focus:ring-dd-accent-ink" />
      <div className="flex items-center gap-3">
        {allowFiles && (<>
          <button type="button" aria-label="Attach files" disabled={disabled} onClick={() => picker.current?.click()} className={cn(round, "text-xl shadow-dd-raised-sm enabled:hover:text-dd-accent-ink")}>+</button>
          <input ref={picker} type="file" multiple accept={accept} hidden onChange={(e) => { setFiles([...files, ...Array.from(e.target.files ?? [])]); e.target.value = ""; }} />
        </>)}
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">{toolbar}</div>
        {maxLength !== undefined && <span className="text-xs tabular-nums text-dd-muted">{text.length}/{maxLength}</span>}
        {loading ? (
          <button type="button" aria-label="Stop generating" onClick={onStop} className={cn(round, "relative text-dd-accent-ink shadow-dd-inset")}>
            <span aria-hidden="true" className="absolute inset-0.5 animate-dd-spin rounded-full border-2 border-current border-r-transparent border-t-transparent" />
            <span aria-hidden="true" className="size-3 rounded-[3px] bg-current" />
          </button>
        ) : (
          <button type="submit" aria-label="Send message" disabled={!ready} className={cn(round, ready ? "bg-[image:var(--dd-fill)] text-dd-on-accent shadow-dd-glow" : "text-dd-muted shadow-dd-raised-sm")}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" /></svg>
          </button>
        )}
      </div>
    </form>
  );
}
