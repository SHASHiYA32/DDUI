// title: Chat with a composer
// description: The full loop: send a message, show a loader, then type out the reply.
"use client";
import * as React from "react";
import { AiLoader } from "@/components/ui/ai-loader";
import { Chat, ChatMessage } from "@/components/ui/chat";
import { PromptInput } from "@/components/ui/prompt-input";
import { StreamingText } from "@/components/ui/streaming-text";

type Message = { id: number; from: "user" | "assistant"; text: string };

export default function Example() {
  const [messages, setMessages] = React.useState<Message[]>([{ id: 0, from: "assistant", text: "Hello. What are you building?" }]);
  const [loading, setLoading] = React.useState(false);
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  function send(text: string) {
    setMessages((list) => [...list, { id: list.length, from: "user", text }]);
    setLoading(true);
    // Replace this timeout with a call to your model.
    timer.current = window.setTimeout(() => {
      setMessages((list) => [...list, { id: list.length, from: "assistant", text: `You said: "${text}". Connect your model here to get a real answer.` }]);
      setLoading(false);
    }, 1200);
  }

  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4">
      <Chat className="h-80">
        {messages.map((m) => (
          <ChatMessage key={m.id} from={m.from}>
            {m.from === "assistant" && m.id > 0 ? <StreamingText text={m.text} /> : m.text}
          </ChatMessage>
        ))}
        {loading && <ChatMessage from="assistant"><AiLoader /></ChatMessage>}
      </Chat>
      <PromptInput onSubmit={send} loading={loading} onStop={() => { window.clearTimeout(timer.current); setLoading(false); }} />
    </div>
  );
}
