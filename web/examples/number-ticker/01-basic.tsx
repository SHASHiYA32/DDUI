// title: Stats that count up
// description: Starts when at least 40% is visible. Scroll away and back to see the first run again by reloading.
import { NumberTicker } from "@/components/ui/number-ticker";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-10 text-center">
      <div><strong className="text-4xl"><NumberTicker value={47} /></strong><p className="m-0 text-sm text-dd-muted">Components</p></div>
      <div><strong className="text-4xl"><NumberTicker value={99.9} decimals={1} suffix="%" /></strong><p className="m-0 text-sm text-dd-muted">Uptime</p></div>
    </div>
  );
}
