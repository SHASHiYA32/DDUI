// title: Render a list from your agent
// description: Map the tool calls in a message to one ToolCall each.
import { ToolCall, type ToolStatus } from "@/components/ui/tool-call";

const calls: { id: string; name: string; status: ToolStatus; input: object; output?: string }[] = [
  { id: "1", name: "list_orders", status: "success", input: { customer: 42 }, output: "2 open orders" },
  { id: "2", name: "check_stock", status: "success", input: { sku: "DD-01" }, output: "14 in stock" },
];

export default function Example() {
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4">
      {calls.map(({ id, ...call }, i) => <ToolCall key={id} {...call} defaultOpen={i === 0} />)}
    </div>
  );
}
