// title: Finished thinking
// description: Closed by default. Pass duration if your API reports it.
import { Reasoning } from "@/components/ui/reasoning";

export default function Example() {
  return (
    <Reasoning duration={7}>
      The user wants a date range. A single calendar with two clicks is simpler than two separate fields.
    </Reasoning>
  );
}
