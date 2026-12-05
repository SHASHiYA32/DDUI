// title: Open with a list of steps
// description: Children can be any markup.
import { Reasoning } from "@/components/ui/reasoning";

export default function Example() {
  return (
    <Reasoning defaultOpen duration={12}>
      <ol className="m-0 list-decimal pl-4">
        <li>Read the error message.</li>
        <li>Find the component that renders twice.</li>
        <li>Move the request into an effect.</li>
      </ol>
    </Reasoning>
  );
}
