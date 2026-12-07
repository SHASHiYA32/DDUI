// title: Leaning card
// description: Move the pointer over it. Reduced motion settings turn the tilt off.
import { TiltCard } from "@/components/ui/tilt-card";

export default function Example() {
  return (
    <TiltCard className="w-64 p-6">
      <span className="text-xs font-bold text-dd-accent-ink">MEMBER</span>
      <h3 className="mb-0 mt-8 text-xl">DD/UI Pro</h3>
      <p className="m-0 text-sm text-dd-muted">Valid forever</p>
    </TiltCard>
  );
}
