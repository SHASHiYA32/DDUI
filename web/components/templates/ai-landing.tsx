"use client";
import * as React from "react";
import { Aurora } from "@/components/ui/aurora";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Meteors } from "@/components/ui/meteors";
import { Orbit } from "@/components/ui/orbit";
import { PromptInput } from "@/components/ui/prompt-input";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";
import { Reasoning } from "@/components/ui/reasoning";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { ToolCall } from "@/components/ui/tool-call";

const ideas = [
  { title: "Plan my week" },
  { title: "Summarize this page" },
  { title: "Write a launch email" },
  { title: "Explain this code" },
];

export default function AiLanding() {
  const [asked, setAsked] = React.useState("");
  return (
    <main className="min-h-screen bg-dd-bg text-dd-text">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <strong className="text-lg">Assistant</strong>
        <a href="#try" className="text-sm font-semibold text-dd-accent-ink">
          Try it
        </a>
      </header>

      <section className="relative isolate overflow-hidden px-5 pb-20 pt-14 text-center sm:pt-20">
        <Aurora intensity={0.25} />
        <Meteors count={12} />
        <div className="relative mx-auto grid max-w-3xl justify-items-center gap-6">
          <span className="rounded-full px-4 py-2 text-xs font-bold shadow-dd-raised-sm">
            <ShimmerText>Now with tools and long memory</ShimmerText>
          </span>
          <h1 className="m-0 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            <ShimmerText variant="gradient">
              An assistant that does the work
            </ShimmerText>
          </h1>
          <p className="m-0 max-w-xl text-lg text-dd-muted">
            Ask in plain words. It reads your files, uses your tools and asks
            before anything risky.
          </p>
          <div id="try" className="relative w-full max-w-xl rounded-[28px]">
            <PromptInput
              placeholder="What should we work on?"
              onSubmit={setAsked}
            />
            <BorderBeam radius={28} size={120} duration={8} />
          </div>
          <p role="status" className="m-0 min-h-6 text-sm text-dd-muted">
            {asked &&
              `This is a template. "${asked}" would be sent to your model here.`}
          </p>
          <PromptSuggestions items={ideas} onSelect={setAsked} />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <BlurFade className="grid gap-5">
          <h2 className="m-0 text-3xl font-extrabold sm:text-4xl">
            See how it thinks
          </h2>
          <p className="m-0 text-dd-muted">
            Every answer can show its reasoning and every action shows exactly
            what it did.
          </p>
          <Reasoning defaultOpen duration={6}>
            Checking the calendar for free slots, then comparing them with the
            travel time.
          </Reasoning>
          <ToolCall
            name="find_free_time"
            status="success"
            input={{ day: "Thursday" }}
            output="Free at 10:00 and 15:30"
          />
          <ToolCall
            name="send_invite"
            status="approval"
            input={{ to: "team@example.com", time: "15:30" }}
          />
        </BlurFade>
        <BlurFade delay={0.15} className="grid justify-items-center">
          <Orbit
            radius={110}
            center={
              <span className="grid size-16 place-items-center rounded-full bg-[image:var(--dd-fill)] text-xl font-extrabold text-dd-on-accent shadow-dd-glow">
                AI
              </span>
            }
          >
            {["Mail", "Docs", "Code", "Chat", "Data"].map((t) => (
              <span
                key={t}
                className="grid size-12 place-items-center rounded-full text-[11px] font-bold shadow-dd-raised-sm"
              >
                {t}
              </span>
            ))}
          </Orbit>
        </BlurFade>
      </section>

      <footer className="mx-auto max-w-6xl border-t border-dd-line px-5 py-8 text-sm text-dd-muted">
        © Assistant. Answers can be wrong. Check important facts.
      </footer>
    </main>
  );
}
