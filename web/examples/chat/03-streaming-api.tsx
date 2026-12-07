// title: Stream from your own API
// description: Reads a streaming HTTP response chunk by chunk, with a working stop button. The demo fakes the server; swap demoReply for fetch.
"use client";
import * as React from "react";
import { Chat, ChatMessage } from "@/components/ui/chat";
import { PromptInput } from "@/components/ui/prompt-input";
import { StreamingText } from "@/components/ui/streaming-text";

type Message = { role: "user" | "assistant"; content: string };

// Stands in for: fetch("/api/chat", { method: "POST", body: JSON.stringify({ messages }), signal })
async function demoReply(messages: Message[], signal: AbortSignal) {
  const words =
    `Here is a streamed answer to "${messages[messages.length - 1].content}". Each word arrives as its own chunk, just like tokens from a model.`.split(
      " ",
    );
  let timer = 0;
  return new Response(
    new ReadableStream({
      start(controller) {
        timer = window.setInterval(() => {
          const word = words.shift();
          if (word && !signal.aborted)
            return controller.enqueue(new TextEncoder().encode(word + " "));
          window.clearInterval(timer);
          controller.close();
        }, 90);
      },
      cancel() {
        window.clearInterval(timer);
      },
    }),
  );
}

export default function Example() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [loading, setLoading] = React.useState(false);
  const controller = React.useRef<AbortController | null>(null);
  React.useEffect(() => () => controller.current?.abort(), []);

  async function send(text: string) {
    const history: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setLoading(true);
    const abort = (controller.current = new AbortController());
    let answer = "";
    try {
      const response = await demoReply(history, abort.signal);
      if (!response.ok || !response.body) throw new Error("Request failed");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (!abort.signal.aborted) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (abort.signal.aborted) await reader.cancel();
    } catch {
      if (!abort.signal.aborted)
        setMessages([
          ...history,
          {
            role: "assistant",
            content: "Something went wrong. Please try again.",
          },
        ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4">
      <Chat className="h-80">
        {messages.length === 0 && (
          <ChatMessage from="system">Send a message to start.</ChatMessage>
        )}
        {messages.map((m, i) => (
          <ChatMessage key={i} from={m.role}>
            {m.role === "assistant" ? (
              <StreamingText
                text={m.content}
                streaming={loading && i === messages.length - 1}
              />
            ) : (
              m.content
            )}
          </ChatMessage>
        ))}
      </Chat>
      <PromptInput
        onSubmit={send}
        loading={loading}
        onStop={() => controller.current?.abort()}
      />
    </div>
  );
}
