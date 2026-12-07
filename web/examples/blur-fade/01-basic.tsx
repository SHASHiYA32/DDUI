// title: Stagger a list
// description: Give each item a growing delay. They play as soon as they scroll into view.
import { BlurFade } from "@/components/ui/blur-fade";

export default function Example() {
  return (
    <div className="grid w-full gap-3">
      {["Create a project", "Invite your team", "Ship it"].map((t, i) => <BlurFade key={t} delay={i * 0.12}><div className="rounded-2xl p-4 font-bold shadow-dd-raised-sm">{i + 1}. {t}</div></BlurFade>)}
    </div>
  );
}
