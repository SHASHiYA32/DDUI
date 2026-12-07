// title: Two rows going opposite ways
// description: Reverse one row for a layered look. Each card can be anything.
import { Marquee } from "@/components/ui/marquee";

const reviews = ["Installed in a minute.", "The dark mode is perfect.", "Finally, soft UI that is accessible.", "Our team ships faster now.", "The toast is brilliant."];
const Card = ({ text }: { text: string }) => <figure className="m-0 w-56 rounded-2xl p-4 text-sm shadow-dd-raised-sm">{text}</figure>;

export default function Example() {
  return (
    <div className="grid w-full gap-4 py-2">
      <Marquee duration={30}>{reviews.map((r) => <Card key={r} text={r} />)}</Marquee>
      <Marquee reverse duration={34}>{[...reviews].reverse().map((r) => <Card key={r} text={r} />)}</Marquee>
    </div>
  );
}
