// title: Flowing gradient headline
// description: Uses your accent colors, so it changes with the theme.
import { ShimmerText } from "@/components/ui/shimmer-text";

export default function Example() {
  return <h3 className="m-0 text-center text-4xl font-extrabold"><ShimmerText variant="gradient" duration={3}>Soft interfaces</ShimmerText></h3>;
}
