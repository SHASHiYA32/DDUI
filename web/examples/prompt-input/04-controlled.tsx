// title: Controlled, with suggestions
// description: Own the value so other buttons can fill the box.
"use client";
import * as React from "react";
import { PromptInput } from "@/components/ui/prompt-input";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";

export default function Example() {
  const [text, setText] = React.useState("");
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4">
      <PromptSuggestions items={[{ title: "Fix grammar", prompt: "Fix the grammar in: " }, { title: "Translate", prompt: "Translate to Sinhala: " }]} onSelect={setText} />
      <PromptInput value={text} onValueChange={setText} onSubmit={() => {}} />
    </div>
  );
}
