// title: Inside a message
// description: Hide the label for a compact typing indicator. Screen readers still hear it.
import { AiLoader } from "@/components/ui/ai-loader";
import { ChatMessage } from "@/components/ui/chat";

export default function Example() {
  return (
    <div className="w-full">
      <ChatMessage from="assistant"><AiLoader showLabel={false} label="Assistant is typing" /></ChatMessage>
    </div>
  );
}
