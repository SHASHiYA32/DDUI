"use client";
import * as React from "react";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const plans = [
  {
    name: "Starter",
    monthly: 0,
    text: "For trying things out.",
    features: ["1 project", "Community support", "Basic analytics"],
  },
  {
    name: "Pro",
    monthly: 19,
    text: "For growing teams.",
    features: [
      "Unlimited projects",
      "Priority support",
      "Advanced analytics",
      "Custom domains",
    ],
    popular: true,
  },
  {
    name: "Business",
    monthly: 49,
    text: "For companies.",
    features: [
      "Everything in Pro",
      "Single sign-on",
      "Audit history",
      "Service agreement",
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = React.useState(false);
  return (
    <main className="min-h-screen bg-dd-bg px-5 py-16 text-dd-text">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="m-0 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Simple pricing
        </h1>
        <p className="mx-auto mb-8 mt-3 max-w-md text-dd-muted">
          Start free. Pay only when your team grows.
        </p>
        <div className="flex justify-center">
          <Switch
            label="Pay yearly and save 20%"
            checked={yearly}
            onCheckedChange={setYearly}
          />
        </div>
      </div>
      <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
        {plans.map((p) => {
          const price = Math.round(p.monthly * (yearly ? 0.8 : 1));
          return (
            <section
              key={p.name}
              aria-label={p.name}
              className="relative grid content-start gap-5 overflow-hidden rounded-3xl p-7 shadow-dd-raised"
            >
              <div className="flex items-center justify-between">
                <h2 className="m-0 text-xl">{p.name}</h2>
                {p.popular && <Badge>Most popular</Badge>}
              </div>
              <p className="m-0 text-sm text-dd-muted">{p.text}</p>
              <p className="m-0">
                <strong className="text-5xl font-extrabold tabular-nums">
                  ${price}
                </strong>
                <span className="text-sm text-dd-muted"> / month</span>
              </p>
              <Button variant={p.popular ? "solid" : "soft"}>
                {p.monthly ? `Choose ${p.name}` : "Start free"}
              </Button>
              <ul className="m-0 grid list-none gap-2.5 p-0 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="font-extrabold text-dd-success"
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              {p.popular && <BorderBeam radius={24} />}
            </section>
          );
        })}
      </div>
      <div className="mx-auto mt-20 max-w-2xl">
        <h2 className="mb-6 text-center text-2xl">Questions</h2>
        <Accordion
          items={[
            {
              value: "a",
              title: "Can I change plans later?",
              content:
                "Yes. Upgrade or downgrade at any time and the difference is shared out fairly.",
            },
            {
              value: "b",
              title: "Do you offer refunds?",
              content:
                "If it is not right for you, ask within 30 days for a full refund.",
            },
            {
              value: "c",
              title: "Is there a discount for students?",
              content: "Yes. Write to us with your school email.",
            },
          ]}
        />
      </div>
    </main>
  );
}
