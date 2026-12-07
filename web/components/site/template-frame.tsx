"use client";
import * as React from "react";

/** Shows a template page in an iframe and keeps its theme in step with the site. */
export function TemplateFrame({ slug, title, className, thumb = false }: { slug: string; title: string; className?: string; thumb?: boolean }) {
  const ref = React.useRef<HTMLIFrameElement>(null);
  const sync = React.useCallback(() => {
    const doc = ref.current?.contentDocument?.documentElement;
    const top = document.documentElement;
    if (!doc) return;
    doc.dataset.mode = top.dataset.mode ?? "light";
    doc.dataset.accent = top.dataset.accent ?? "indigo";
  }, []);
  React.useEffect(() => {
    const watcher = new MutationObserver(sync);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode", "data-accent"] });
    return () => watcher.disconnect();
  }, [sync]);
  return (
    <iframe ref={ref} src={`/templates/preview/${slug}/`} title={title} loading="lazy" onLoad={sync}
      className={className} {...(thumb ? { tabIndex: -1, "aria-hidden": true } : {})} />
  );
}
