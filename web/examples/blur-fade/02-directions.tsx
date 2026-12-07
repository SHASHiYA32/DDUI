// title: Directions and repeat
// description: repeat plays again every time the item scrolls into view.
import { BlurFade } from "@/components/ui/blur-fade";

export default function Example() {
  return (
    <div className="grid w-full grid-cols-2 gap-3 text-center text-sm font-bold">
      {(["up", "down", "left", "right"] as const).map((d, i) => <BlurFade key={d} direction={d} delay={i * 0.1} repeat offset={30}><div className="rounded-2xl p-4 shadow-dd-raised-sm">{d}</div></BlurFade>)}
    </div>
  );
}
