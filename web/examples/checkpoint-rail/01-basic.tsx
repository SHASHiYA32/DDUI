// title: Rewind an agent run
// description: Select an earlier step to see what would be undone.
"use client";
import { CheckpointRail } from "@/components/ui/checkpoint-rail";

export default function Example() {
  return (
    <CheckpointRail steps={[
      { id: "1", title: "Read the brief", time: "09:01" },
      { id: "2", title: "Drafted the page", time: "09:03", detail: "3 files changed" },
      { id: "3", title: "Emailed the client", time: "09:05", permanent: true },
      { id: "4", title: "Updated styles", time: "09:08", detail: "1 file changed" },
    ]} />
  );
}
