// title: Compact and controlled
// description: Hide the list and send the chosen level with your request.
"use client";
import * as React from "react";
import { AutonomyDial } from "@/components/ui/autonomy-dial";

export default function Example() {
  const [level, setLevel] = React.useState("ask");
  return (
    <div className="grid w-full justify-items-center gap-3">
      <AutonomyDial compact label="Email assistant" value={level} onValueChange={setLevel}
        levels={[{ id: "draft", label: "Draft" }, { id: "ask", label: "Ask first" }, { id: "send", label: "Send" }]} />
      <code className="text-sm text-dd-muted">{JSON.stringify({ autonomy: level })}</code>
    </div>
  );
}
