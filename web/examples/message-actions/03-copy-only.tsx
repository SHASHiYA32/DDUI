// title: Copy only
// description: A single quiet button, useful under user messages.
import { ChatMessage } from "@/components/ui/chat";
import { MessageActions } from "@/components/ui/message-actions";

export default function Example() {
  return (
    <div className="w-full">
      <ChatMessage from="user" footer={<MessageActions copyText="Summarise this page" />}>Summarise this page</ChatMessage>
    </div>
  );
}
