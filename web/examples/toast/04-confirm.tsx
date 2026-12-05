// title: Confirm
// description: toast.confirm resolves true or false, so you can await the answer.
"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function Example() {
  async function remove() {
    const yes = await toast.confirm({
      title: "Delete this project?",
      description: "This cannot be undone.",
      tone: "danger",
      confirmLabel: "Delete",
      cancelLabel: "Keep it",
      position: "top-center",
    });
    if (yes) toast.success("Project deleted");
    else toast.info("Nothing was changed");
  }
  return <Button variant="danger" onClick={remove}>Delete project</Button>;
}
