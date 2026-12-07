// title: Variants and sizes
// description: default, outline, raised and inset. size="sm" tightens the spacing.
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item";

export default function Example() {
  return (
    <ItemGroup className="w-full">
      {(["default", "outline", "raised", "inset"] as const).map((v) => (
        <Item key={v} variant={v} size="sm">
          <ItemContent><ItemTitle>{v}</ItemTitle><ItemDescription>variant="{v}"</ItemDescription></ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
