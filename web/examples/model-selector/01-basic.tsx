// title: Basic
// description: Uncontrolled, starting on the first available model.
import { ModelSelector } from "@/components/ui/model-selector";

export default function Example() {
  return (
    <ModelSelector models={[
      { id: "small", name: "Small", description: "Fastest and cheapest" },
      { id: "medium", name: "Medium", description: "Good for most work", badge: "Default" },
      { id: "large", name: "Large", description: "Not on your plan", disabled: true },
    ]} defaultValue="medium" />
  );
}
