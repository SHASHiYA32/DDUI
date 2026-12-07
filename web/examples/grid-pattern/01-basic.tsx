// title: Glowing grid
// description: Squares appear at random places and fade away.
import { GridPattern } from "@/components/ui/grid-pattern";

export default function Example() {
  return (
    <div className="relative grid h-64 w-full place-items-center overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <GridPattern />
      <h3 className="relative m-0 text-2xl">Build on a grid</h3>
    </div>
  );
}
