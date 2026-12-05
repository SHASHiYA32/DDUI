// title: Confirm before rewinding
// description: onRewind can be async. Return false to stay where you are.
"use client";
import { CheckpointRail } from "@/components/ui/checkpoint-rail";
import { toast } from "@/components/ui/toast";

export default function Example() {
  return (
    <CheckpointRail label="Deploy history"
      steps={[{ id: "a", title: "Version 1.0" }, { id: "b", title: "Version 1.1" }, { id: "c", title: "Version 1.2" }]}
      onRewind={async (target, undone) => {
        const yes = await toast.confirm({ title: `Roll back to ${target.title}?`, description: `${undone.length} release(s) will be removed.`, confirmLabel: "Roll back" });
        if (yes) toast.success(`Now on ${target.title}`);
        return yes;
      }} />
  );
}
