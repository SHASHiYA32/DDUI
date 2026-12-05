"use client";
import Link from "next/link";
import * as React from "react";
import index from "@/lib/generated/index.json";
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
      <span aria-hidden="true">$</span><code>{text}</code>
      <button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(text); setState("Copied"); } catch { setState("Select it"); }
        setTimeout(() => setState("Copy"), 1600);
      }}>{state}</button>
    </div>
  );
}

function HeroChat() {
  const [question, setQuestion] = React.useState("Can I ship this today?");
  const [answer, setAnswer] = React.useState("Yes. Tests pass and two small edits are waiting for your review.");
  const [loading, setLoading] = React.useState(false);
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div className="tile tile-pad">
      <Chat className="h-72" label="Demo conversation">
        <ChatMessage from="user">{question}</ChatMessage>
        <ChatMessage from="assistant">{loading ? <AiLoader showLabel={false} /> : <StreamingText key={question} text={answer} speed={38} />}</ChatMessage>
      </Chat>
      <PromptInput loading={loading} onStop={() => { window.clearTimeout(timer.current); setLoading(false); setAnswer("Stopped."); }}
        toolbar={<ContextMeter used={21800} limit={128000} />}
        onSubmit={(text) => {
          setQuestion(text); setLoading(true);
          timer.current = window.setTimeout(() => { setAnswer("This is a demo reply. Connect your own model and it streams right here."); setLoading(false); }, 1100);
        }} />
    </div>
  );
}

function HeroTool() {
  const [status, setStatus] = React.useState<ToolStatus>("approval");
  const timer = React.useRef<number>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div className="grid gap-3">
      <ToolCall name="deploy_site" status={status} input={{ branch: "main" }}
        onDeny={() => setStatus("denied")}
        onApprove={() => { setStatus("running"); timer.current = window.setTimeout(() => { setStatus("success"); toast.success("Site deployed", { position: "top-center" }); }, 1400); }} />
      {(status === "success" || status === "denied") && <button type="button" className="hero-reset" onClick={() => setStatus("approval")}>Run again</button>}
    </div>
  );
}

function HeroFresh() {
  const [at, setAt] = React.useState<number>(() => Date.now());
  return <Freshness label="Synced" updatedAt={at} maxAge={90} onRefresh={() => setAt(Date.now())} />;
}

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-copy">
        <Link className="hero-pill" href="/docs/components/autonomy-dial"><LogoMark size={22} /><span><strong>New:</strong> next generation components</span><span aria-hidden="true">→</span></Link>
        <h1>Soft interfaces that <em>think with you.</em></h1>
        <p>{index.components.length} animated React components for products and AI apps. Light, dark and five color themes. Install only what you need, and own every file.</p>
        <div className="row center">
          <Link className="cta cta-solid" href="/docs/components">Browse components</Link>
          <Link className="cta" href="/docs/installation">Get started</Link>
        </div>
        <CopyLine text="npx ddui-cli@latest init" />
      </div>
      <div className="hero-stage" role="group" aria-label="Live component examples">
        <div className="hero-col">
          <div className="tile tile-pad float-a"><AutonomyDial compact levels={[{ id: "s", label: "Suggest", risk: "low" }, { id: "a", label: "Assist", risk: "low" }, { id: "g", label: "Act", risk: "medium" }, { id: "f", label: "Auto", risk: "high" }]} defaultValue="g" /></div>
          <div className="float-b"><HeroTool /></div>
          <div className="tile tile-pad float-c">
            <div className="flex flex-wrap items-center justify-between gap-3"><AvatarGroup people={people} max={3} size={40} /><Badge tone="success" live>Live</Badge></div>
            <Switch label="Notify the team" defaultChecked />
          </div>
        </div>
        <div className="hero-col hero-main"><HeroChat /></div>
        <div className="hero-col">
          <div className="float-c"><ChangeReview title="AI edits" parts={["We ", { id: "a", before: "are shipping", after: "ship", reason: "Shorter." }, " on ", { id: "b", before: "Friday", after: "Monday", reason: "Safer release day." }, "."]} /></div>
          <div className="tile tile-pad float-a justify-items-center">
            <HeroFresh />
            <HoldButton tone="danger" onConfirm={() => toast.error("Cache cleared", { position: "top-center" })}>Hold to clear cache</HoldButton>
          </div>
        </div>
      </div>
    </section>
  );
}
