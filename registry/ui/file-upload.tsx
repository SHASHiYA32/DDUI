"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface FileUploadProps {
  label: string;
  /** Same format as the input accept attribute, for example "image/*,.pdf". */
  accept?: string;
  multiple?: boolean;
  /** Largest file allowed, in bytes. */
  maxSize?: number;
  /** Receives the accepted files. Upload them with your own request. */
  onFilesChange?: (files: File[]) => void;
  className?: string;
}

const size = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`);

function matches(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith(".") ? file.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? file.type.startsWith(a.slice(0, -1)) : file.type === a);
}

export function FileUpload({ label, accept, multiple, maxSize, onFilesChange, className }: FileUploadProps) {
  const id = React.useId();
  const [files, setFiles] = React.useState<File[]>([]);
  const [error, setError] = React.useState("");
  const [over, setOver] = React.useState(false);

  const update = (next: File[]) => { setFiles(next); onFilesChange?.(next); };
  const take = (list: FileList | null) => {
    const incoming = Array.from(list ?? []).slice(0, multiple ? undefined : 1);
    if (!incoming.length) return;
    const wrong = incoming.filter((f) => !matches(f, accept));
    const large = incoming.filter((f) => matches(f, accept) && maxSize !== undefined && f.size > maxSize);
    setError([wrong.length ? `Wrong file type: ${wrong.map((f) => f.name).join(", ")}.` : "", large.length ? `Over ${size(maxSize!)}: ${large.map((f) => f.name).join(", ")}.` : ""].filter(Boolean).join(" "));
    const good = incoming.filter((f) => !wrong.includes(f) && !large.includes(f));
    if (good.length) update(multiple ? [...files, ...good] : good);
  };

  return (
    <div data-slot="dd-file-upload" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3 text-left text-dd-text", className)}>
      <span id={`${id}-l`} className="text-sm font-semibold">{label}</span>
      <label onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(false); }}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); }}
        className={cn("grid cursor-pointer justify-items-center gap-2 rounded-3xl border-2 border-dashed border-transparent px-5 py-8 text-center shadow-dd-inset transition duration-300 ease-dd-spring has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-dd-accent-ink", over && "scale-[1.02] border-dd-accent")}>
        <span aria-hidden="true" className={cn("grid size-12 place-items-center rounded-2xl text-xl text-dd-accent-ink shadow-dd-raised-sm transition duration-300 ease-dd-spring", over && "-translate-y-1.5")}>↑</span>
        <span className="text-sm font-semibold">{over ? "Drop to add" : "Drop files here or browse"}</span>
        {maxSize !== undefined && <span className="text-xs text-dd-muted">Up to {size(maxSize)} each</span>}
        <input type="file" accept={accept} multiple={multiple} aria-labelledby={`${id}-l`} className="sr-only" onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
      </label>
      {error && <p role="alert" className="animate-dd-note text-[13px] text-dd-danger">{error}</p>}
      {files.length > 0 && (
        <ul className="grid gap-3">
          {files.map((f, i) => (
            <li key={`${f.name}-${f.lastModified}-${i}`} className="flex animate-dd-panel items-center gap-3 rounded-2xl px-4 py-3 shadow-dd-raised-sm">
              <span className="min-w-0 flex-1"><strong className="block truncate text-sm">{f.name}</strong><small className="text-xs text-dd-muted">{size(f.size)}</small></span>
              <button type="button" aria-label={`Remove ${f.name}`} onClick={() => update(files.filter((_, j) => j !== i))} className="size-8 shrink-0 cursor-pointer rounded-[10px] text-lg leading-none text-dd-danger shadow-dd-raised-sm active:shadow-dd-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dd-accent-ink">×</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
