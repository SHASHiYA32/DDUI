// title: List of items
// description: ItemGroup makes the list. Each Item can hold media, content and actions.
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const icon = (d: string) => <svg aria-hidden="true" viewBox="0 0 24 24" className="[stroke-linecap:round] [stroke-linejoin:round]"><path d={d} /></svg>;

export default function Example() {
  return (
    <ItemGroup className="w-full">
      <Item variant="raised">
        <ItemMedia variant="icon">{icon("M5 13l4 4L19 7")}</ItemMedia>
        <ItemContent><ItemTitle>Account verified</ItemTitle><ItemDescription>Your email address is confirmed.</ItemDescription></ItemContent>
        <ItemActions><Badge tone="success">Done</Badge></ItemActions>
      </Item>
      <Item variant="raised">
        <ItemMedia variant="icon">{icon("M12 8v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z")}</ItemMedia>
        <ItemContent><ItemTitle>Plan renews soon</ItemTitle><ItemDescription>Your plan renews on the 1st.</ItemDescription></ItemContent>
        <ItemActions><Button size="sm">Manage</Button></ItemActions>
      </Item>
    </ItemGroup>
  );
}
