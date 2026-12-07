// title: Icons around a logo
// description: Children orbit and stay upright. Anything works as an item.
import { Orbit } from "@/components/ui/orbit";

const item = "grid size-11 place-items-center rounded-full text-sm font-extrabold shadow-dd-raised-sm";

export default function Example() {
  return (
    <Orbit radius={100} center={<span className="grid size-16 place-items-center rounded-full bg-[image:var(--dd-fill)] text-lg font-extrabold text-dd-on-accent shadow-dd-glow">DD</span>}>
      {["R", "N", "T", "V"].map((l) => <span key={l} className={item}>{l}</span>)}
    </Orbit>
  );
}
