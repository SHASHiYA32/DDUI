// title: Stronger and faster
// description: intensity is opacity from 0 to 1. speed multiplies the movement.
import { Aurora } from "@/components/ui/aurora";

export default function Example() {
  return (
    <div className="relative grid h-64 w-full place-items-center overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <Aurora intensity={0.7} speed={2.5} />
      <h3 className="relative m-0 text-2xl">Change the accent color above</h3>
    </div>
  );
}
