// title: With a model picker and token meter
// description: Anything passed to toolbar sits beside the send button.
"use client";
import * as React from "react";
import { ContextMeter } from "@/components/ui/context-meter";
import { ModelSelector } from "@/components/ui/model-selector";
import { PromptInput } from "@/components/ui/prompt-input";

const models = [
  { id: "fast", name: "Fast", description: "Quick everyday answers" },
  { id: "smart", name: "Smart", description: "Slower, for hard problems", badge: "Pro" },
];

export default function Example() {
  const [model, setModel] = React.useState("fast");
  const [used, setUsed] = React.useState(18400);
  return (
    <PromptInput onSubmit={(text) => setUsed((n) => n + text.length * 40)}
      toolbar={<>
        <ModelSelector side="top" models={models} value={model} onValueChange={setModel} />
        <ContextMeter used={used} limit={128000} />
      </>} />
  );
}
