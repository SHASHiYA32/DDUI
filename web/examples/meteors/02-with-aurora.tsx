// title: Combined with Aurora
// description: Effects stack. Order them from back to front.
import { Aurora } from "@/components/ui/aurora";
import { Meteors } from "@/components/ui/meteors";

export default function Example() {
  return (
    <div className="relative grid h-64 w-full place-items-center overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <Aurora intensity={0.3} />
      <Meteors count={10} />
      <h3 className="relative m-0 text-2xl">Launch night</h3>
    </div>
  );
}
