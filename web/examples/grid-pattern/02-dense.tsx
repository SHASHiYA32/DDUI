// title: Small cells, no edge fade
// description: A tighter grid with more squares, filling the whole box.
import { GridPattern } from "@/components/ui/grid-pattern";

export default function Example() {
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <GridPattern size={24} squares={30} duration={3} fade={false} />
    </div>
  );
}
