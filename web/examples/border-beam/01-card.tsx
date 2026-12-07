// title: Glowing card
// description: The parent needs position: relative and a matching corner radius.
import { BorderBeam } from "@/components/ui/border-beam";

export default function Example() {
  return (
    <div className="relative w-full overflow-hidden rounded-3xl p-8 text-center shadow-dd-raised">
      <h3 className="m-0 text-xl">Pro plan</h3>
      <p className="mb-0 mt-2 text-sm text-dd-muted">Unlimited projects and priority support.</p>
      <BorderBeam radius={24} />
    </div>
  );
}
