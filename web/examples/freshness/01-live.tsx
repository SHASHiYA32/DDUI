// title: Live data
// description: The ring drains over maxAge seconds, then says Stale. Refresh resets it.
"use client";
import * as React from "react";
import { Freshness } from "@/components/ui/freshness";

export default function Example() {
  const [at, setAt] = React.useState(() => Date.now());
  return <Freshness updatedAt={at} maxAge={20} onRefresh={async () => { await new Promise((r) => setTimeout(r, 700)); setAt(Date.now()); }} />;
}
