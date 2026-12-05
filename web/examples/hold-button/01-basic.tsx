// title: Hold to confirm
// description: Press and hold with a pointer, Space or Enter. Letting go early cancels.
"use client";
import * as React from "react";
import { HoldButton } from "@/components/ui/hold-button";

export default function Example() {
  const [count, setCount] = React.useState(0);
  return (
    <div className="grid justify-items-center gap-3">
      <HoldButton onConfirm={() => setCount((n) => n + 1)}>Hold to publish</HoldButton>
      <p className="m-0 text-sm text-dd-muted" role="status">Published {count} times</p>
    </div>
  );
}
