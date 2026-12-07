// title: Vertical
// description: Give it a height. The edges fade top and bottom.
import { Marquee } from "@/components/ui/marquee";

export default function Example() {
  return (
    <Marquee vertical duration={14} className="h-64">
      {["Design", "Build", "Test", "Ship", "Learn"].map((w) => <span key={w} className="w-44 rounded-2xl py-3 text-center font-bold shadow-dd-raised-sm">{w}</span>)}
    </Marquee>
  );
}
