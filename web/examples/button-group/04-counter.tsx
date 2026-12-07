// title: With text and vertical
// description: ButtonGroupText holds a value between buttons. orientation="vertical" stacks them.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";

export default function Example() {
  const [n, setN] = React.useState(2);
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ButtonGroup aria-label="Quantity">
        <Button variant="ghost" size="icon" aria-label="Decrease" disabled={n <= 0} onClick={() => setN(n - 1)}>−</Button>
        <ButtonGroupText aria-live="polite" className="min-w-14 justify-center tabular-nums text-dd-text">{n}</ButtonGroupText>
        <Button variant="ghost" size="icon" aria-label="Increase" onClick={() => setN(n + 1)}>+</Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <Button variant="ghost" size="sm">Zoom in</Button>
        <Button variant="ghost" size="sm">Zoom out</Button>
        <Button variant="ghost" size="sm">Reset</Button>
      </ButtonGroup>
    </div>
  );
}
