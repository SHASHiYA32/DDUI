// title: Money and counting down
// description: from sets the starting number, even above value.
import { NumberTicker } from "@/components/ui/number-ticker";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-2">
      <strong className="text-4xl"><NumberTicker value={128400} prefix="$" duration={2200} /></strong>
      <span className="text-sm text-dd-muted">Left to raise: <NumberTicker from={500} value={120} /></span>
    </div>
  );
}
