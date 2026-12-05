// title: While code is arriving
// description: Set streaming until the block is complete so nobody copies half of it.
"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";

const full = `const res = await fetch("/api/chat");
const text = await res.text();
console.log(text);`;

export default function Example() {
  const [length, setLength] = React.useState(full.length);
  const streaming = length < full.length;
  React.useEffect(() => {
    if (!streaming) return;
    const timer = window.setTimeout(() => setLength((n) => n + 3), 60);
    return () => window.clearTimeout(timer);
  }, [length, streaming]);
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] justify-items-center gap-4">
      <CodeBlock language="ts" code={full.slice(0, length)} streaming={streaming} />
      <Button size="sm" disabled={streaming} onClick={() => setLength(0)}>Replay</Button>
    </div>
  );
}
