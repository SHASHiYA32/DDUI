// title: Rings behind a button
// description: Draws attention to a single call to action.
import { Button } from "@/components/ui/button";
import { Ripple } from "@/components/ui/ripple";

export default function Example() {
  return (
    <div className="relative grid h-72 w-full place-items-center overflow-hidden rounded-3xl bg-dd-bg shadow-dd-inset">
      <Ripple />
      <Button variant="solid" className="relative">Start free</Button>
    </div>
  );
}
