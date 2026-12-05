// title: Get the final text
// description: onChange returns the text with accepted edits applied.
"use client";
import * as React from "react";
import { ChangeReview } from "@/components/ui/change-review";

export default function Example() {
  const [text, setText] = React.useState("Meeting is on Monday at 9.");
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-3">
      <ChangeReview title="Calendar update" onChange={setText}
        parts={["Meeting is on ", { id: "day", before: "Monday", after: "Tuesday", reason: "Monday is a holiday." }, " at ", { id: "time", before: "9", after: "10" }, "."]} />
      <p className="m-0 text-sm text-dd-muted" role="status">Result: {text}</p>
    </div>
  );
}
