"use client";
import Link from "next/link";
import * as React from "react";
import index from "@/lib/generated/index.json";
import templates from "@/lib/generated/templates.json";
import { Aurora } from "@/components/ui/aurora";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { GridPattern } from "@/components/ui/grid-pattern";
import { Marquee } from "@/components/ui/marquee";
import { Meteors } from "@/components/ui/meteors";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { WordRotate } from "@/components/ui/word-rotate";
import { AiLoader } from "@/components/ui/ai-loader";
import { AutonomyDial } from "@/components/ui/autonomy-dial";
import { AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ChangeReview } from "@/components/ui/change-review";
import { Chat, ChatMessage } from "@/components/ui/chat";
import { ContextMeter } from "@/components/ui/context-meter";
import { Freshness } from "@/components/ui/freshness";
import { HoldButton } from "@/components/ui/hold-button";
import { PromptInput } from "@/components/ui/prompt-input";
import { StreamingText } from "@/components/ui/streaming-text";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { ToolCall, type ToolStatus } from "@/components/ui/tool-call";
import { LogoMark } from "./logo";
import { people } from "./demos";

function CopyLine({ text }: { text: string }) {
  const [state, setState] = React.useState("Copy");
  return (
    <div className="hero-install">
      <span aria-hidden="true">$</span>
      <code>{text}</code>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setState("Copied");
          } catch {
            setState("Select it");
          }
          setTimeout(() => setState("Copy"), 1600);
        }}
      >
        {state}
      </button>
    </div>
  );
}

function HeroChat() {
  const [question, setQuestion] = React.useState("Can I ship this today?");
  const [answer, setAnswer] = React.useState(
    "Yes. Tests pass and two small edits are waiting for your review.",
  );
  const [loading, setLoading] = React.useState(false);
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div className="tile tile-pad">
      <Chat className="h-72" label="Demo conversation">
        <ChatMessage from="user">{question}</ChatMessage>
        <ChatMessage from="assistant">
          {loading ? (
            <AiLoader showLabel={false} />
          ) : (
            <StreamingText key={question} text={answer} speed={38} />
          )}
        </ChatMessage>
      </Chat>
      <PromptInput
        loading={loading}
        onStop={() => {
          window.clearTimeout(timer.current);
          setLoading(false);
          setAnswer("Stopped.");
        }}
        toolbar={<ContextMeter used={21800} limit={128000} />}
        onSubmit={(text) => {
          setQuestion(text);
          setLoading(true);
          timer.current = window.setTimeout(() => {
            setAnswer(
              "This is a demo reply. Connect your own model and it streams right here.",
            );
            setLoading(false);
          }, 1100);
        }}
      />
    </div>
  );
}

function HeroTool() {
  const [status, setStatus] = React.useState<ToolStatus>("approval");
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div className="grid gap-3">
      <ToolCall
        name="deploy_site"
        status={status}
        input={{ branch: "main" }}
        onDeny={() => setStatus("denied")}
        onApprove={() => {
          setStatus("running");
          timer.current = window.setTimeout(() => {
            setStatus("success");
            toast.success("Site deployed", { position: "top-center" });
          }, 1400);
        }}
      />
      {(status === "success" || status === "denied") && (
        <button
          type="button"
          className="hero-reset"
          onClick={() => setStatus("approval")}
        >
          Run again
        </button>
      )}
    </div>
  );
}

function HeroFresh() {
  const [at, setAt] = React.useState<number>(() => Date.now());
  return (
    <Freshness
      label="Synced"
      updatedAt={at}
      maxAge={90}
      onRefresh={() => setAt(Date.now())}
    />
  );
}

export function Hero() {
  const count = index.components.length;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <BlurFade>
          <Link className="hero-pill" href="/templates">
            <LogoMark size={22} />
            <span>
              <strong>
                <ShimmerText>New</ShimmerText>
              </strong>{" "}
              page templates and effects
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </BlurFade>
        <h1 id="hero-title">
          <span className="hero-word">
            <WordRotate
              words={["soft", "animated", "AI-ready", "accessible"]}
            />
          </span>{" "}
          React interfaces in minutes
        </h1>
        <p>
          DD/UI is a free, open source React component library. Get {count}{" "}
          animated components, page templates and decorative effects for
          Tailwind CSS, with light and dark modes and five color themes. Copy
          the source and own every file.
        </p>
        <BlurFade delay={0.24}>
          <div className="row center">
            <Link className="cta cta-solid" href="/templates">
              Browse templates
            </Link>
            <Link className="cta" href="/docs/components">
              Browse components
            </Link>
          </div>
        </BlurFade>
        <BlurFade delay={0.32}>
          <CopyLine text="npx ddui-cli@latest init" />
        </BlurFade>
      </div>
      <div className="hero-marquee" aria-label="Works with">
        <Marquee duration={32} gap={14}>
          {[
            "React",
            "Next.js",
            "Vite",
            "Remix",
            "Tailwind CSS v4",
            "TypeScript",
            "React 18",
            "React 19",
          ].map((t) => (
            <span key={t} className="hero-chip">
              {t}
            </span>
          ))}
        </Marquee>
      </div>
      <div className="hero-frame">
        <h2 className="sr-only">Live examples of DD/UI components</h2>
        <div
          className="hero-stage"
          role="group"
          aria-label="Live component examples"
        >
          <div className="hero-col">
            <div className="tile tile-pad float-a">
              <AutonomyDial
                compact
                levels={[
                  { id: "s", label: "Suggest", risk: "low" },
                  { id: "a", label: "Assist", risk: "low" },
                  { id: "g", label: "Act", risk: "medium" },
                  { id: "f", label: "Auto", risk: "high" },
                ]}
                defaultValue="g"
              />
            </div>
            <div className="float-b">
              <HeroTool />
            </div>
            <div className="tile tile-pad float-c">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <AvatarGroup people={people} max={3} size={40} />
                <Badge tone="success" live>
                  Live
                </Badge>
              </div>
              <Switch label="Notify the team" defaultChecked />
            </div>
          </div>
          <div className="hero-col hero-main">
            <HeroChat />
          </div>
          <div className="hero-col">
            <div className="float-c">
              <ChangeReview
                title="AI edits"
                parts={[
                  "We ",
                  {
                    id: "a",
                    before: "are shipping",
                    after: "ship",
                    reason: "Shorter.",
                  },
                  " on ",
                  {
                    id: "b",
                    before: "Friday",
                    after: "Monday",
                    reason: "Safer release day.",
                  },
                  ".",
                ]}
              />
            </div>
            <div className="tile tile-pad float-a justify-items-center">
              <HeroFresh />
              <HoldButton
                tone="danger"
                onConfirm={() =>
                  toast.error("Cache cleared", { position: "top-center" })
                }
              >
                Hold to clear cache
              </HoldButton>
            </div>
          </div>
        </div>
        <BorderBeam radius={36} size={160} duration={10} />
      </div>
      <dl className="hero-stats">
        {(
          [
            [count, "Components", ""],
            [templates.length, "Page templates", ""],
            [
              index.components.filter((c) => c.group === "Effects").length,
              "Decor effects",
              "",
            ],
            [5, "Color themes", ""],
          ] as [number, string, string][]
        ).map(([n, l]) => (
          <div key={l}>
            <dt>
              <NumberTicker value={n} />
            </dt>
            <dd>{l}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
