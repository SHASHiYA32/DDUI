// title: Inside a headline
// description: The width is the longest word, so the text around it never shifts.
import { WordRotate } from "@/components/ui/word-rotate";

export default function Example() {
  return <h3 className="m-0 text-center text-3xl font-extrabold">Build <span className="text-dd-accent-ink"><WordRotate words={["faster", "softer", "smarter"]} /></span> apps</h3>;
}
