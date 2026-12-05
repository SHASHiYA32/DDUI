// title: Basic
// description: Enter sends and Shift plus Enter adds a new line. The box grows with the text.
"use client";
import * as React from "react";
import { PromptInput } from "@/components/ui/prompt-input";

export default function Example() {
  const [sent, setSent] = React.useState("");
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-3">
      <PromptInput onSubmit={setSent} />
      <p className="m-0 break-words text-sm text-dd-muted" role="status">{sent ? `Sent: ${sent}` : "Nothing sent yet."}</p>
    </div>
  );
}
