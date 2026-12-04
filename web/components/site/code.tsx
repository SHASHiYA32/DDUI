"use client";
import * as React from "react";
import { Button } from "@/components/dd/button";
import { Tabs } from "@/components/dd/tabs";

export function Code({ children, title = "Code" }: { children: string; title?: string }) {
  const [done, setDone] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  return (
    <figure className="code">
      <figcaption>
        <span>{title}</span>
        <Button size="sm" success={done} onClick={async () => {
          try { await navigator.clipboard.writeText(children); setDone(true); setTimeout(() => setDone(false), 1500); }
          catch { setFailed(true); }
        }}>{failed ? "Select to copy" : "Copy"}</Button>
      </figcaption>
      <pre tabIndex={0}><code>{children}</code></pre>
    </figure>
  );
}

const runners: Record<string, string> = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx" };

export function Command({ args }: { args: string }) {
  const [pm, setPm] = React.useState("npm");
  return (
    <div className="command">
      <Tabs label="Package manager" value={pm} onValueChange={setPm} items={Object.keys(runners).map((k) => ({ value: k, label: k }))} />
      <Code title="Terminal">{`${runners[pm]} ddui-cli@latest ${args}`}</Code>
    </div>
  );
}
