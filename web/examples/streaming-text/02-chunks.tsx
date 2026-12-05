// title: Follow a live stream
// description: Append chunks to the text and keep streaming true until the last one.
"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { StreamingText } from "@/components/ui/streaming-text";

const chunks = ["Reading ", "your ", "files. ", "Found ", "three ", "places ", "to ", "improve."];

export default function Example() {
  const [count, setCount] = React.useState(0);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    if (count >= chunks.length) return setRunning(false);
    const timer = window.setTimeout(() => setCount(count + 1), 220);
    return () => window.clearTimeout(timer);
  }, [running, count]);

  return (
    <div className="grid w-full justify-items-center gap-5 text-center">
      <p className="m-0 min-h-12"><StreamingText text={chunks.slice(0, count).join("")} streaming={running} /></p>
      <Button size="sm" variant="solid" loading={running} onClick={() => { setCount(0); setRunning(true); }}>Start stream</Button>
    </div>
  );
}
