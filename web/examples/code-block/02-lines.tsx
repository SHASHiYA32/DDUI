// title: File name, line numbers and highlights
// description: Point at the lines the answer is talking about.
import { CodeBlock } from "@/components/ui/code-block";

const code = `export function total(items: Item[]) {
  return items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
}`;

export default function Example() {
  return <CodeBlock filename="cart.ts" language="ts" lineNumbers highlight={[3]} code={code} />;
}
