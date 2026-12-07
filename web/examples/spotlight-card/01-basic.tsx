// title: Pointer light
// description: Move your pointer across the card. Touch screens show no light.
import { SpotlightCard } from "@/components/ui/spotlight-card";

export default function Example() {
  return (
    <SpotlightCard className="w-full p-8">
      <h3 className="m-0 text-xl">Realtime sync</h3>
      <p className="mb-0 mt-2 text-sm text-dd-muted">Changes reach every device in under a second.</p>
    </SpotlightCard>
  );
}
