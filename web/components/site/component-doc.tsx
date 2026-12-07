"use client";
import * as React from "react";
import Link from "next/link";
import { Tabs } from "@/components/ui/tabs";
import { docs, type Example } from "./demos";
import { Code, Command } from "./code";
import sources from "@/lib/generated/sources.json";

const wide = [
  "data-table",
  "chat",
  "prompt-input",
  "code-block",
  "change-review",
  "marquee",
  "border-beam",
  "aurora",
  "grid-pattern",
  "meteors",
  "ripple",
  "orbit",
  "carousel",
  "navbar",
  "image-card",
  "item",
];

function Preview({
  name,
  demo: Demo,
  code,
}: {
  name: string;
  demo: React.ComponentType;
  code: string;
}) {
  return (
    <Tabs
      label="Example"
      items={[
        {
          value: "preview",
          label: "Preview",
          content: (
            <div
              className={
                wide.includes(name)
                  ? name === "navbar"
                    ? "stage [&>div]:max-w-4xl"
                    : "stage [&>div]:max-w-2xl"
                  : "stage"
              }
            >
              <div>
                <Demo />
              </div>
            </div>
          ),
        },
        {
          value: "code",
          label: "Code",
          content: <Code title="Usage">{code}</Code>,
        },
      ]}
    />
  );
}

function Examples({ name, items }: { name: string; items: Example[] }) {
  return (
    <>
      <h2>Examples</h2>
      <p>
        {items.length} ways to use it. Each preview runs exactly the code in its
        Code tab.
      </p>
      {items.map((e) => (
        <section key={e.title} className="mt-9">
          <h3 className="text-lg">{e.title}</h3>
          <p className="mb-4 mt-1 max-w-[72ch] text-sm text-dd-muted">
            {e.description}
          </p>
          <Preview name={name} demo={e.demo} code={e.code} />
          {e.server && <Code title={e.server.title}>{e.server.code}</Code>}
        </section>
      ))}
    </>
  );
}

export function ComponentDoc({ name }: { name: string }) {
  const { demo, code, props, examples } = docs[name];
  const files = (sources as Record<string, Record<string, string>>)[name];
  return (
    <>
      {!examples && <Preview name={name} demo={demo} code={code} />}
      <h2>Install</h2>
      <Command args={`add ${name}`} />
      {examples ? (
        <Examples name={name} items={examples} />
      ) : (
        <>
          <h2>Usage</h2>
          <Code title="Example">{code}</Code>
        </>
      )}
      <h2>Props</h2>
      <div className="doc-table">
        <table>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            {props.map(([a, b, c]) => (
              <tr key={a}>
                <td>
                  <code>{a}</code>
                </td>
                <td>{b}</td>
                <td>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Found a problem or have an idea?{" "}
        <Link href={`/docs/feedback?component=${name}`}>
          Send feedback about this component
        </Link>
        .
      </p>
      <h2>Source</h2>
      {Object.entries(files).map(([f, text]) => (
        <Code key={f} title={f}>
          {text}
        </Code>
      ))}
    </>
  );
}
