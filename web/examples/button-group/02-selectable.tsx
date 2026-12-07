// title: Pick one
// description: Use aria-pressed on the buttons to build a segmented control.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export default function Example() {
  const [view, setView] = React.useState("grid");
  return (
    <ButtonGroup aria-label="View">
      {["list", "grid", "board"].map((v) => (
        <Button key={v} variant="ghost" aria-pressed={view === v} onClick={() => setView(v)} className={view === v ? "text-dd-accent-ink! shadow-dd-inset!" : ""}>
          {v[0].toUpperCase() + v.slice(1)}
        </Button>
      ))}
    </ButtonGroup>
  );
}
