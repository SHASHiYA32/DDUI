// title: Attachments and a character limit
// description: Let people add files. onSubmit receives the text and the File objects.
"use client";
import * as React from "react";
import { PromptInput } from "@/components/ui/prompt-input";

export default function Example() {
  const [summary, setSummary] = React.useState("");
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-3">
      <PromptInput allowFiles accept="image/*,.pdf,.txt" maxLength={500} placeholder="Ask about a file"
        onSubmit={(text, files) => setSummary(`${files.length} file(s), ${text.length} characters`)} />
      <p className="m-0 text-sm text-dd-muted" role="status">{summary}</p>
    </div>
  );
}
