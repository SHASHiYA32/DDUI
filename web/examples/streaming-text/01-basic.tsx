// title: Type out a finished answer
// description: Give it the whole text and it reveals it at a steady pace.
"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { StreamingText } from "@/components/ui/streaming-text";

export default function Example() {
  const [run, setRun] = React.useState(0);
  return (
    <div className="grid w-full justify-items-center gap-5 text-center">
      <StreamingText key={run} speed={45} text="DD/UI components are plain files in your project, so you can read and change every line." />
      <Button size="sm" onClick={() => setRun(run + 1)}>Replay</Button>
    </div>
  );
}
