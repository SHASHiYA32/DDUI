// title: Controlled
// description: Save the choice in your own state and send it with each request.
"use client";
import * as React from "react";
import { ModelSelector } from "@/components/ui/model-selector";

const models = [{ id: "chat-v1", name: "Chat" }, { id: "code-v1", name: "Code" }, { id: "vision-v1", name: "Vision" }];

export default function Example() {
  const [model, setModel] = React.useState("chat-v1");
  return (
    <div className="grid justify-items-center gap-4">
      <ModelSelector models={models} value={model} onValueChange={setModel} />
      <code className="text-sm text-dd-muted">{JSON.stringify({ model })}</code>
    </div>
  );
}
