import Link from "next/link";
import templates from "@/lib/generated/templates.json";
import { Command } from "@/components/site/code";
import { TemplateFrame } from "@/components/site/template-frame";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "React page templates",
  description:
    "Free React and Tailwind page templates: SaaS landing, AI landing, pricing, sign in, dashboard and AI chat. Preview each one, then add it with one command.",
  path: "/templates",
});

export default function Page() {
  return (
    <main className="tpl-page">
      <p className="eyebrow">Templates</p>
      <h1>Start from a finished page</h1>
      <p className="lead">
        Landing pages, pricing, sign in, a dashboard and an AI chat. Each one is
        a single file that uses DD/UI components. Add it with one command and
        make it yours.
      </p>
      <div className="tpl-grid">
        {templates.map((t) => (
          <article key={t.name} className="tpl-card">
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
              <h2>
                <Link href={`/templates/${t.name}`}>{t.title}</Link>
              </h2>
              <p>{t.description}</p>
              <ul aria-label="Tags">
                {t.tags.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <h2 className="mt-16">Use one in your project</h2>
      <Command args="add pricing" />
    </main>
  );
}
