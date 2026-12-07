"use client";
import * as React from "react";
import { Tabs } from "@/components/ui/tabs";
import { Code, Command } from "./code";
import { TemplateFrame } from "./template-frame";

const sizes = { desktop: "100%", tablet: "820px", mobile: "390px" } as const;

export function TemplateView({
  slug,
  title,
  code,
  file,
}: {
  slug: string;
  title: string;
  code: string;
  file: string;
}) {
  const [tab, setTab] = React.useState("preview");
  const [size, setSize] = React.useState<keyof typeof sizes>("desktop");
  return (
    <div className="tpl-view">
      <div className="tpl-bar">
        <Tabs
          label="View"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: "preview", label: "Preview" },
            { value: "code", label: "Code" },
          ]}
        />
        {tab === "preview" && (
          <Tabs
            label="Screen size"
            value={size}
            onValueChange={(v) => setSize(v as keyof typeof sizes)}
            items={Object.keys(sizes).map((k) => ({
              value: k,
              label: k[0].toUpperCase() + k.slice(1),
            }))}
          />
        )}
        <a
          className="tpl-open"
          href={`/templates/preview/${slug}/`}
          target="_blank"
          rel="noreferrer"
        >
          Open in new tab<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      {tab === "preview" ? (
        <div className="tpl-stage">
          <div className="tpl-device" style={{ width: sizes[size] }}>
            <TemplateFrame
              slug={slug}
              title={`${title} preview`}
              className="tpl-iframe"
            />
          </div>
        </div>
      ) : (
        <div className="tpl-code">
          <Code title={file}>{code}</Code>
        </div>
      )}
      <h2>Install</h2>
      <Command args={`add ${slug}`} />
    </div>
  );
}
