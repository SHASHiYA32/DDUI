// title: Under a chat message
// description: The footer slot keeps sources attached to their reply.
import { ChatMessage } from "@/components/ui/chat";
import { Sources } from "@/components/ui/sources";

export default function Example() {
  return (
    <div className="w-full">
      <ChatMessage from="assistant" footer={<Sources items={[{ title: "Company handbook", url: "https://example.com/handbook", snippet: "Section 4, leave policy." }]} />}>
        You have 14 days of annual leave.
      </ChatMessage>
    </div>
  );
}
