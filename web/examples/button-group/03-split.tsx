// title: Split button
// description: A main action next to a smaller one for more choices. Label the icon button.
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export default function Example() {
  return (
    <ButtonGroup aria-label="Publish">
      <Button variant="solid">Publish</Button>
      <Button variant="solid" size="icon" aria-label="More publish options">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]"><path d="M6 9l6 6 6-6" /></svg>
      </Button>
    </ButtonGroup>
  );
}
