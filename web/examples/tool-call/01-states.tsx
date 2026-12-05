// title: Every state
// description: Pass the status your agent reports. Click a row to see its input and output.
import { ToolCall } from "@/components/ui/tool-call";

export default function Example() {
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4">
      <ToolCall name="search_docs" status="success" input={{ query: "refund policy" }} output={{ matches: 3 }} />
      <ToolCall name="read_file" status="running" input={{ path: "report.csv" }} />
      <ToolCall name="send_report" status="pending" />
      <ToolCall name="get_weather" status="error" input={{ city: "Kandy" }} error="The weather service timed out." />
    </div>
  );
}
