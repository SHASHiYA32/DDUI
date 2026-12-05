// title: Do something when it finishes
// description: onDone is a good moment to show actions or follow-up prompts. Use smooth={false} to show chunks as they arrive.
"use client";
import * as React from "react";
import { MessageActions } from "@/components/ui/message-actions";
import { StreamingText } from "@/components/ui/streaming-text";

const answer = "Use a database index on the columns you filter by most often.";

export default function Example() {
  const [done, setDone] = React.useState(false);
  return (
    <div className="grid w-full justify-items-center gap-3 text-center">
      <StreamingText text={answer} speed={30} onDone={() => setDone(true)} />
      {done && <MessageActions copyText={answer} onRate={() => {}} />}
    </div>
  );
}
