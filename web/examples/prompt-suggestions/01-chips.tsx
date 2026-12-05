// title: Chips
// description: Short follow-ups under a reply.
"use client";
import * as React from "react";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";

export default function Example() {
  const [picked, setPicked] = React.useState("");
  return (
    <div className="grid w-full justify-items-center gap-4">
      <PromptSuggestions items={[{ title: "Make it shorter" }, { title: "Add an example" }, { title: "Explain simply" }]} onSelect={setPicked} />
      <p className="m-0 min-h-5 text-sm text-dd-muted" role="status">{picked}</p>
    </div>
  );
}
