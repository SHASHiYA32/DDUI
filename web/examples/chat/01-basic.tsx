// title: A simple conversation
// description: Messages from the user and the assistant, with a system note.
import { Chat, ChatMessage } from "@/components/ui/chat";

export default function Example() {
  return (
    <Chat className="h-80">
      <ChatMessage from="system">Today</ChatMessage>
      <ChatMessage from="user">How do I center a div?</ChatMessage>
      <ChatMessage from="assistant">Give the parent <code>display: grid</code> and <code>place-items: center</code>.</ChatMessage>
    </Chat>
  );
}
