// title: Ask before running
// description: Use the approval status for anything that spends money, sends messages or deletes data.
"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { ToolCall, type ToolStatus } from "@/components/ui/tool-call";

export default function Example() {
  const [status, setStatus] = React.useState<ToolStatus>("approval");
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  function approve() {
    setStatus("running");
    // Run the tool on your server, then set success or error.
    timer.current = window.setTimeout(() => setStatus("success"), 1500);
  }

  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] justify-items-center gap-4">
      <ToolCall name="send_email" status={status} input={{ to: "team@example.com", subject: "Weekly report" }}
        output={status === "success" ? "Message sent." : undefined} onApprove={approve} onDeny={() => setStatus("denied")} />
      <Button size="sm" variant="ghost" onClick={() => { window.clearTimeout(timer.current); setStatus("approval"); }}>Reset</Button>
    </div>
  );
}
