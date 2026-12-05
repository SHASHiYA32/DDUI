// title: Compact ring
// description: Turns amber at 70% and red at 90%.
import { ContextMeter } from "@/components/ui/context-meter";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <ContextMeter used={24000} limit={128000} />
      <ContextMeter used={96000} limit={128000} />
      <ContextMeter used={121000} limit={128000} cost="$0.42" />
    </div>
  );
}
