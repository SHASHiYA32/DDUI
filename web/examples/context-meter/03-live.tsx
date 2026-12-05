// title: Update after each reply
// description: Feed it the token counts your API returns.
"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { ContextMeter } from "@/components/ui/context-meter";

export default function Example() {
  const [used, setUsed] = React.useState(8000);
  return (
    <div className="grid w-full justify-items-center gap-5">
      <ContextMeter variant="bar" used={used} limit={64000} />
      <Button size="sm" onClick={() => setUsed(used > 56000 ? 8000 : used + 12000)}>Add a reply</Button>
    </div>
  );
}
