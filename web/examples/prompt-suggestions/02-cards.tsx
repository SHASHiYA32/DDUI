// title: Starter cards
// description: Fill an empty chat. prompt is sent while title and description are shown.
"use client";
import * as React from "react";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";

const starters = [
  { icon: "✎", title: "Draft an email", description: "Polite and short", prompt: "Draft a short, polite email asking for a meeting." },
  { icon: "⌘", title: "Review code", description: "Find bugs", prompt: "Review this code and list any bugs." },
];

export default function Example() {
  const [prompt, setPrompt] = React.useState("");
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4">
      <PromptSuggestions layout="cards" items={starters} onSelect={setPrompt} />
      <p className="m-0 min-h-5 text-sm text-dd-muted" role="status">{prompt}</p>
    </div>
  );
}
