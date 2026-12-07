"use client";
import * as React from "react";
import { AiLoader } from "@/components/ui/ai-loader";
import { Chat, ChatMessage } from "@/components/ui/chat";
import { ContextMeter } from "@/components/ui/context-meter";
import { MessageActions } from "@/components/ui/message-actions";
import { ModelSelector } from "@/components/ui/model-selector";
import { PromptInput } from "@/components/ui/prompt-input";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";
import { Reasoning } from "@/components/ui/reasoning";
import { Sources } from "@/components/ui/sources";
import { StreamingText } from "@/components/ui/streaming-text";
import { ToolCall } from "@/components/ui/tool-call";

type Message = { id: number; from: "user" | "assistant"; text: string };
const models = [
  { id: "fast", name: "Fast", description: "Quick answers" },
  {
    id: "smart",
    name: "Smart",
    description: "Better for hard problems",
    badge: "Pro",
  },
];
const history = ["Launch checklist", "Refund policy", "Trip to Kandy"];

export default function AiChat() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [busy, setBusy] = React.useState(false);
  const [model, setModel] = React.useState("fast");
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  function send(text: string) {
    setMessages((m) => [...m, { id: m.length, from: "user", text }]);
    setBusy(true);
    // Replace this timeout with a streaming request to your model.
    timer.current = window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: m.length,
          from: "assistant",
          text: `Here is a sample answer to "${text}". Connect your model to see a real one.`,
        },
      ]);
      setBusy(false);
    }, 1400);
  }

  return (
    <div className="grid h-screen bg-dd-bg text-dd-text lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="hidden content-start gap-2 p-5 lg:grid">
        <button
          type="button"
          onClick={() => setMessages([])}
          className="mb-3 cursor-pointer rounded-xl bg-[image:var(--dd-fill)] px-4 py-3 text-sm font-bold text-dd-on-accent shadow-dd-glow focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink"
        >
          New chat
        </button>
        {history.map((h) => (
          <a
            key={h}
            href="#"
            className="truncate rounded-xl px-3 py-2.5 text-sm font-semibold text-dd-muted hover:shadow-dd-inset"
          >
            {h}
          </a>
        ))}
      </aside>
      <main className="mx-auto grid h-screen min-h-0 w-full max-w-3xl grid-rows-[minmax(0,1fr)_auto] gap-4 p-4 sm:p-6">
        {messages.length === 0 ? (
          <div className="grid content-center justify-items-center gap-6 text-center">
            <h1 className="m-0 text-3xl font-extrabold">How can I help?</h1>
            <PromptSuggestions
              layout="cards"
              onSelect={send}
              items={[
                { title: "Draft an email", description: "Short and polite" },
                { title: "Explain a topic", description: "In simple words" },
                { title: "Plan a trip", description: "With a budget" },
              ]}
            />
          </div>
        ) : (
          <Chat className="h-full" label="Conversation">
            {messages.map((m) => (
              <ChatMessage
                key={m.id}
                from={m.from}
                footer={
                  m.from === "assistant" ? (
                    <MessageActions
                      copyText={m.text}
                      onRegenerate={() => send(messages[m.id - 1].text)}
                      onRate={() => {}}
                    />
                  ) : undefined
                }
              >
                {m.from === "assistant" ? (
                  <div className="grid gap-3">
                    {m.id === 1 && (
                      <>
                        <Reasoning duration={3}>
                          Looking for the best way to answer in a few short
                          steps.
                        </Reasoning>
                        <ToolCall
                          name="search_web"
                          status="success"
                          input={{ query: messages[0].text }}
                          output="3 results"
                        />
                      </>
                    )}
                    <StreamingText text={m.text} speed={60} />
                    {m.id === 1 && (
                      <Sources
                        items={[
                          {
                            title: "Example source",
                            url: "https://example.com",
                            snippet: "Replace with your real sources.",
                          },
                        ]}
                      />
                    )}
                  </div>
                ) : (
                  m.text
                )}
              </ChatMessage>
            ))}
            {busy && (
              <ChatMessage from="assistant">
                <AiLoader />
              </ChatMessage>
            )}
          </Chat>
        )}
        <PromptInput
          loading={busy}
          onStop={() => {
            window.clearTimeout(timer.current);
            setBusy(false);
          }}
          onSubmit={send}
          toolbar={
            <>
              <ModelSelector
                side="top"
                models={models}
                value={model}
                onValueChange={setModel}
              />
              <ContextMeter
                used={messages.length * 900 + 1200}
                limit={128000}
              />
            </>
          }
        />
      </main>
    </div>
  );
}
