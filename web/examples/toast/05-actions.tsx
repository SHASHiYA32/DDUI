// title: Actions, styles and custom content
// description: Add an undo button, use the solid style, keep a toast open or draw your own body.
"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <Button size="sm" onClick={() => toast({ title: "Message archived", duration: 6000, action: { label: "Undo", onClick: () => toast.success("Restored") } })}>Undo</Button>
      <Button size="sm" onClick={() => toast({ title: "You are on the Pro plan", variant: "solid", icon: "★" })}>Solid</Button>
      <Button size="sm" onClick={() => toast({ id: "offline", title: "You are offline", tone: "warning", duration: Infinity })}>Stays open</Button>
      <Button size="sm" onClick={() => toast({ title: "Custom", content: (close) => (
        <div className="grid gap-3 p-5 text-center">
          <strong>Enjoying DD/UI?</strong>
          <Button size="sm" variant="solid" onClick={close}>Yes</Button>
        </div>
      ) })}>Custom</Button>
      <Button size="sm" variant="ghost" onClick={() => toast.dismiss()}>Close all</Button>
    </div>
  );
}
