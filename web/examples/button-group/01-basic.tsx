// title: Basic
// description: Wrap buttons in a ButtonGroup. Give the group an aria-label so screen readers know what it is.
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export default function Example() {
  return (
    <ButtonGroup aria-label="Text alignment">
      <Button variant="ghost">Left</Button>
      <Button variant="ghost">Center</Button>
      <Button variant="ghost">Right</Button>
    </ButtonGroup>
  );
}
