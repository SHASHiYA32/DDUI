// title: Slower and longer
// description: interval is in milliseconds.
import { WordRotate } from "@/components/ui/word-rotate";

export default function Example() {
  return <p className="m-0 text-center text-xl">Made for <strong><WordRotate interval={3500} words={["designers", "developers", "founders", "agencies"]} /></strong></p>;
}
