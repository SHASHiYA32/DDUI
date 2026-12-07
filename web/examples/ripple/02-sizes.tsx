// title: Fewer, wider rings
// description: size is the first ring in pixels. gap is the space between rings.
import { Ripple } from "@/components/ui/ripple";

export default function Example() {
  return (
    <div className="relative grid h-72 w-full place-items-center overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <Ripple rings={3} size={120} gap={110} />
      <span className="relative text-3xl" aria-hidden="true">◎</span>
    </div>
  );
}
