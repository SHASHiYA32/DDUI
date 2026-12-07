// title: Gentle tilt without a shine
// description: Lower max and turn the glare off for a calmer feel.
import { TiltCard } from "@/components/ui/tilt-card";

export default function Example() {
  return <TiltCard max={4} glare={false} className="w-64 p-6 text-center"><strong>Calm card</strong><p className="mb-0 mt-1 text-sm text-dd-muted">Tilts just a little.</p></TiltCard>;
}
