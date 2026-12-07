// title: A feature grid
// description: Each card lights up on its own.
import { SpotlightCard } from "@/components/ui/spotlight-card";

const features = [["Fast", "Static by default."], ["Private", "Your data stays yours."], ["Open", "Own every file."], ["Soft", "Easy on the eyes."]];

export default function Example() {
  return (
    <div className="grid w-full grid-cols-2 gap-4">
      {features.map(([t, d]) => <SpotlightCard key={t} size={200} className="rounded-2xl p-5"><strong>{t}</strong><p className="mb-0 mt-1 text-xs text-dd-muted">{d}</p></SpotlightCard>)}
    </div>
  );
}
