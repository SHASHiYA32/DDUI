"use client";
import Link from "next/link";
import templates from "@/lib/generated/templates.json";
import { Aurora } from "@/components/ui/aurora";
import { BlurFade } from "@/components/ui/blur-fade";
import { Meteors } from "@/components/ui/meteors";
import { Orbit } from "@/components/ui/orbit";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TiltCard } from "@/components/ui/tilt-card";
import { TemplateFrame } from "./template-frame";

export function TemplatesTease() {
  return (
    <section className="section">
      <h2>Start from a finished page</h2>
      <p>
        Landing pages, pricing, sign in, a dashboard and an AI chat. Add one
        with a single command.
      </p>
      <div className="tease-grid">
        {templates.slice(0, 3).map((t, i) => (
          <BlurFade key={t.name} delay={i * 0.1}>
            <article className="tpl-card">
              <Link
                href={`/templates/${t.name}`}
                className="tpl-thumb"
                aria-label={`Open ${t.title} template`}
              >
                <TemplateFrame
                  slug={t.name}
                  title={`${t.title} thumbnail`}
                  className="tpl-thumb-frame"
                  thumb
                />
              </Link>
              <div className="tpl-meta">
                <h3 className="m-0">
                  <Link href={`/templates/${t.name}`}>{t.title}</Link>
                </h3>
                <p>{t.description}</p>
              </div>
            </article>
          </BlurFade>
        ))}
      </div>
      <Link className="tease-more" href="/templates">
        See all templates →
      </Link>
    </section>
  );
}

export function EffectsTease() {
  return (
    <section className="section">
      <h2>Make your site feel alive</h2>
      <p>
        Drop-in effects for backgrounds, cards and headings. They follow your
        theme and stop when people prefer less motion.
      </p>
      <div className="fx-grid">
        <div className="fx-cell">
          <Aurora intensity={0.5} />
          <Meteors count={10} />
          <strong className="relative text-2xl">
            <ShimmerText variant="gradient">Aurora and meteors</ShimmerText>
          </strong>
        </div>
        <SpotlightCard className="fx-cell">
          <span className="text-lg font-bold">Move your pointer here</span>
          <p>Spotlight card</p>
        </SpotlightCard>
        <div className="fx-cell">
          <TiltCard className="p-8 shadow-dd-raised rounded-3xl">
            <span className="text-lg font-bold">Tilt card</span>
          </TiltCard>
        </div>
        <div className="fx-cell">
          <Orbit radius={70} itemSize={38} center={<strong>UI</strong>}>
            {["A", "B", "C"].map((x) => (
              <span
                key={x}
                className="grid size-9 place-items-center rounded-full text-xs font-bold shadow-dd-raised-sm"
              >
                {x}
              </span>
            ))}
          </Orbit>
        </div>
      </div>
      <Link className="tease-more" href="/docs/components/marquee">
        Explore the effects →
      </Link>
    </section>
  );
}
