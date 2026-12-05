"use client";
import { Tabs } from "@/components/ui/tabs";
import { docs } from "./demos";
import { Code, Command } from "./code";
import sources from "@/lib/generated/sources.json";

export function ComponentDoc({ name }: { name: string }) {
  const { demo: Demo, code, props } = docs[name];
  const files = (sources as Record<string, Record<string, string>>)[name];
  return (<>
    <Tabs label="Example" items={[
      { value: "preview", label: "Preview", content: <div className={name === "data-table" ? "stage [&>div]:max-w-3xl" : "stage"}><div><Demo /></div></div> },
      { value: "code", label: "Code", content: <Code title="Usage">{code}</Code> },
    ]} />
    <h2>Install</h2>
    <Command args={`add ${name}`} />
    <h2>Usage</h2>
    <Code title="Example">{code}</Code>
    <h2>Props</h2>
    <div className="table"><table>
      <thead><tr><th>Prop</th><th>Type</th><th>What it does</th></tr></thead>
      <tbody>{props.map(([a, b, c]) => <tr key={a}><td><code>{a}</code></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
    </table></div>
    <h2>Source</h2>
    {Object.entries(files).map(([f, text]) => <Code key={f} title={f}>{text}</Code>)}
  </>);
}
