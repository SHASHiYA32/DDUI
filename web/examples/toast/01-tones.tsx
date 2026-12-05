// title: Tones
// description: Shortcuts for the four tones. Add toaster once in your root layout.
"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <Button size="sm" onClick={() => toast.info("New version available")}>Info</Button>
      <Button size="sm" onClick={() => toast.success("Invite sent", { description: "Kasun will get an email." })}>Success</Button>
      <Button size="sm" onClick={() => toast.warning("Storage almost full")}>Warning</Button>
      <Button size="sm" onClick={() => toast.error("Payment failed", { description: "Check your card details." })}>Error</Button>
    </div>
  );
}
