// title: Fresh, ageing and stale
// description: Color follows how much time is left.
"use client";
import * as React from "react";
import { Freshness } from "@/components/ui/freshness";

export default function Example() {
  const [now] = React.useState(() => Date.now());
  return (
    <div className="grid justify-items-center gap-4">
      <Freshness label="Prices" updatedAt={now - 30_000} maxAge={3600} />
      <Freshness label="Stock" updatedAt={now - 3_000_000} maxAge={3600} />
      <Freshness label="Forecast" updatedAt={now - 90_000_000} maxAge={86400} />
    </div>
  );
}
