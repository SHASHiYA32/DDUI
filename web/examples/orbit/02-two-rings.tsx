// title: Two rings, opposite directions
// description: Nest orbits inside each other by passing one as the center.
import { Orbit } from "@/components/ui/orbit";

const dot = "grid size-9 place-items-center rounded-full text-xs font-bold shadow-dd-raised-sm";

export default function Example() {
  return (
    <Orbit radius={120} duration={30} itemSize={40} center={
      <Orbit radius={60} duration={18} reverse itemSize={36} center={<span className="text-2xl" aria-hidden="true">★</span>}>
        {["A", "B", "C"].map((l) => <span key={l} className={dot}>{l}</span>)}
      </Orbit>
    }>
      {["1", "2", "3", "4", "5"].map((l) => <span key={l} className={dot}>{l}</span>)}
    </Orbit>
  );
}
