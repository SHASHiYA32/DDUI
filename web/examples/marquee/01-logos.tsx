// title: Logo strip
// description: Pause on hover is on by default. Raise repeat if the content is short.
import { Marquee } from "@/components/ui/marquee";

const brands = ["Northwind", "Acme", "Globex", "Initech", "Umbrella", "Hooli"];

export default function Example() {
  return (
    <Marquee className="w-full py-3" duration={22}>
      {brands.map((b) => <span key={b} className="rounded-2xl px-6 py-3 text-sm font-bold text-dd-muted shadow-dd-raised-sm">{b}</span>)}
    </Marquee>
  );
}
