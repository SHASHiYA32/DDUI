// title: While the model thinks
// description: Set active to open the panel and count seconds. It closes again when thinking ends.
"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Reasoning } from "@/components/ui/reasoning";
import { StreamingText } from "@/components/ui/streaming-text";

export default function Example() {
  const [active, setActive] = React.useState(false);
  const [thought, setThought] = React.useState("Press the button to start.");
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  function think() {
    setActive(true);
    setThought("Comparing the options. First check what the data looks like, then pick the cheapest query.");
    timer.current = window.setTimeout(() => setActive(false), 4000);
  }

  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] justify-items-center gap-4">
      <Reasoning active={active}><StreamingText text={thought} streaming={active} speed={40} /></Reasoning>
      <Button size="sm" disabled={active} onClick={think}>Think</Button>
    </div>
  );
}
