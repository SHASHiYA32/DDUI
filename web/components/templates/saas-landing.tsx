"use client";
import { Aurora } from "@/components/ui/aurora";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { GridPattern } from "@/components/ui/grid-pattern";
import { Marquee } from "@/components/ui/marquee";
import { NumberTicker } from "@/components/ui/number-ticker";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { WordRotate } from "@/components/ui/word-rotate";

const logos = [
  "Northwind",
  "Acme",
  "Globex",
  "Initech",
  "Umbrella",
  "Hooli",
  "Stark",
];
const features = [
  ["Realtime sync", "Every change reaches every device in under a second."],
  ["Built-in analytics", "See what people use, without a second tool."],
  ["Team roles", "Give each person exactly the access they need."],
  ["Audit history", "Know who changed what, and undo it."],
  ["Open API", "Connect anything with a few lines of code."],
  ["Soft by design", "A calm interface that is easy to look at all day."],
];
const stats: [number, string, string?][] = [
  [12000, "Teams"],
  [99.9, "Uptime", "%"],
  [4, "Seconds to set up"],
];

export default function SaasLanding() {
  return (
    <main className="min-h-screen bg-dd-bg text-dd-text">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <strong className="text-lg">Product</strong>
        <nav
          aria-label="Page sections"
          className="hidden gap-7 text-sm font-semibold text-dd-muted sm:flex"
        >
          <a href="#features">Features</a>
          <a href="#numbers">Numbers</a>
        </nav>
        <Button size="sm" variant="solid">
          Get started
        </Button>
      </header>

      <section className="relative isolate overflow-hidden px-5 pb-24 pt-16 text-center sm:pt-24">
        <Aurora intensity={0.28} />
        <GridPattern />
        <div className="relative mx-auto grid max-w-3xl justify-items-center gap-6">
          <span className="rounded-full px-4 py-2 text-xs font-bold shadow-dd-raised-sm">
            <ShimmerText>New: team workspaces are here</ShimmerText>
          </span>
          <h1 className="m-0 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            The calmest way to run{" "}
            <span className="text-dd-accent-ink">
              <WordRotate words={["projects", "support", "sales", "teams"]} />
            </span>
          </h1>
          <p className="m-0 max-w-xl text-lg text-dd-muted">
            Plan, track and ship in one soft, fast workspace. No clutter, no
            learning curve.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="solid">
              Start free
            </Button>
            <Button size="lg">Book a demo</Button>
          </div>
        </div>
      </section>

      <section aria-label="Customers" className="mx-auto max-w-5xl px-5">
        <p className="mb-5 text-center text-sm font-semibold text-dd-muted">
          Trusted by teams at
        </p>
        <Marquee duration={26} className="py-3">
          {logos.map((l) => (
            <span
              key={l}
              className="rounded-2xl px-6 py-3 text-sm font-bold text-dd-text shadow-dd-raised-sm"
            >
              {l}
            </span>
          ))}
        </Marquee>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-24">
        <BlurFade>
          <h2 className="m-0 text-center text-3xl font-extrabold sm:text-4xl">
            Everything in one place
          </h2>
        </BlurFade>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, text], i) => (
            <BlurFade key={title} delay={i * 0.08}>
              <SpotlightCard className="h-full p-6">
                <h3 className="m-0 text-lg">{title}</h3>
                <p className="mb-0 mt-2 text-sm text-dd-muted">{text}</p>
              </SpotlightCard>
            </BlurFade>
          ))}
        </div>
      </section>

      <section
        id="numbers"
        className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-5 text-center sm:grid-cols-3"
      >
        {stats.map(([value, label, suffix]) => (
          <div key={label}>
            <strong className="text-5xl font-extrabold">
              <NumberTicker
                value={value}
                suffix={suffix}
                decimals={value % 1 ? 1 : 0}
              />
            </strong>
            <p className="m-0 mt-1 text-sm text-dd-muted">{label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24">
        <div className="relative grid justify-items-center gap-5 overflow-hidden rounded-[32px] p-10 text-center shadow-dd-raised sm:p-16">
          <h2 className="m-0 text-3xl font-extrabold sm:text-4xl">
            Ready when you are
          </h2>
          <p className="m-0 max-w-md text-dd-muted">
            Free for small teams. Upgrade only when you grow.
          </p>
          <Button size="lg" variant="solid">
            Create your workspace
          </Button>
          <BorderBeam radius={32} size={140} duration={9} />
        </div>
      </section>

      <footer className="mx-auto max-w-6xl border-t border-dd-line px-5 py-8 text-sm text-dd-muted">
        © Product. All rights reserved.
      </footer>
    </main>
  );
}
