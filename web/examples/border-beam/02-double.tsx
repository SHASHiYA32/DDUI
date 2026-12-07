// title: Two beams and a custom color
// description: Offset the second beam with delay and run it the other way.
import { BorderBeam } from "@/components/ui/border-beam";

export default function Example() {
  return (
    <div className="relative grid h-40 w-full place-items-center overflow-hidden rounded-[28px] shadow-dd-inset">
      <strong>Hover nothing. Just watch.</strong>
      <BorderBeam radius={28} size={120} duration={8} from="var(--dd-success)" to="var(--dd-accent)" />
      <BorderBeam radius={28} size={120} duration={8} delay={4} reverse />
    </div>
  );
}
