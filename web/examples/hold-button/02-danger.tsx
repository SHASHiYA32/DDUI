// title: Destructive actions
// description: A longer hold for things that cannot be undone.
"use client";
import { HoldButton } from "@/components/ui/hold-button";
import { toast } from "@/components/ui/toast";

export default function Example() {
  return <HoldButton tone="danger" holdMs={2000} confirmedLabel="Deleted" onConfirm={() => toast.error("Database deleted")}>Hold to delete database</HoldButton>;
}
