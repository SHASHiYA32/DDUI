// title: Background for a hero
// description: Put it first inside a relative container and place your content above.
import { Aurora } from "@/components/ui/aurora";

export default function Example() {
  return (
    <div className="relative grid h-64 w-full place-items-center overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <Aurora />
      <h3 className="relative m-0 text-2xl">Soft, moving color</h3>
    </div>
  );
}
