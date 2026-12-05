// title: Source list
// description: A compact button that expands into the pages behind an answer. Only web addresses become links.
import { Sources } from "@/components/ui/sources";

export default function Example() {
  return (
    <Sources defaultOpen items={[
      { title: "React documentation", url: "https://react.dev/learn", snippet: "Learn how to build with components." },
      { title: "MDN: Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API" },
    ]} />
  );
}
