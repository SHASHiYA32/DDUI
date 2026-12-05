// title: Copy, regenerate and rate
// description: Each button appears only when you pass its prop.
"use client";
import * as React from "react";
import { MessageActions } from "@/components/ui/message-actions";

export default function Example() {
  const [note, setNote] = React.useState("");
  return (
    <div className="grid justify-items-center gap-3">
      <MessageActions copyText="The answer text" onRegenerate={() => setNote("Regenerating")} onRate={(r) => setNote(r ? `Rated ${r}` : "Rating cleared")} />
      <p className="m-0 min-h-5 text-sm text-dd-muted" role="status">{note}</p>
    </div>
  );
}
