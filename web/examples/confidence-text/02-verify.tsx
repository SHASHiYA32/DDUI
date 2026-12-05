// title: Verify a claim
// description: Wire onVerify to a search, a second model or a human reviewer.
"use client";
import * as React from "react";
import { ConfidenceText, type Claim } from "@/components/ui/confidence-text";

export default function Example() {
  const [queue, setQueue] = React.useState<string[]>([]);
  const check = (claim: Claim) => setQueue((q) => (q.includes(claim.text) ? q : [...q, claim.text]));
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-3">
      <ConfidenceText threshold={0.8} onVerify={check} parts={["The library was released in ", { text: "2019", confidence: 0.6 }, "."]} />
      <p className="m-0 text-sm text-dd-muted" role="status">{queue.length ? `Queued: ${queue.join(", ")}` : "Nothing queued."}</p>
    </div>
  );
}
