// title: Three variants
// description: Dots for chat replies, an orb for longer jobs and bars where text will appear.
import { AiLoader } from "@/components/ui/ai-loader";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-7">
      <AiLoader />
      <AiLoader variant="orb" label="Generating image" />
      <AiLoader variant="bars" label="Writing summary" />
    </div>
  );
}
