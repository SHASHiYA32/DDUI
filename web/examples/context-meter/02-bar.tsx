// title: Bar with details
// description: Good for settings and usage pages.
import { ContextMeter } from "@/components/ui/context-meter";

export default function Example() {
  return (
    <div className="grid w-full gap-5">
      <ContextMeter variant="bar" used={52300} limit={200000} cost="$0.18" />
      <ContextMeter variant="bar" used={910000} limit={1000000} label="Monthly quota" />
    </div>
  );
}
