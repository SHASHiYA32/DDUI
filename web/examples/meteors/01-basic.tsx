// title: Shooting stars
// description: Count controls how many. They fall in random places.
import { Meteors } from "@/components/ui/meteors";

export default function Example() {
  return (
    <div className="relative grid h-64 w-full place-items-center overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <Meteors count={18} />
      <h3 className="relative m-0 text-2xl">Make a wish</h3>
    </div>
  );
}
