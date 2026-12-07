import Link from "next/link";
import index from "@/lib/generated/index.json";
import { Code, Command } from "@/components/site/code";
import { EffectsTease, TemplatesTease } from "@/components/site/home-sections";
import { Hero } from "@/components/site/hero";
import { Email } from "@/components/site/email";
import { LogoMark } from "@/components/site/logo";
import { Showcase } from "@/components/site/showcase";
import { Accents, ModeToggle } from "@/components/site/theme";
import { JsonLd } from "@/components/site/json-ld";
import { SITE, pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "DD/UI: soft UI components, templates and effects for React",
    path: "/",
  }),
  title: {
    absolute: "DD/UI: soft UI components, templates and effects for React",
  },
};

export default function Home() {
  return (
    <main className="home">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.name,
            url: SITE.url,
            description: SITE.description,
            inLanguage: "en",
          },
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: SITE.name,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any",
            description: SITE.description,
            url: SITE.url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            keywords: SITE.keywords.join(", "),
          },
        ]}
      />
      <Hero />
      <Showcase />
      <TemplatesTease />
      <EffectsTease />
      <section className="section">
        <h2>Every component</h2>
        <p>Built for AI apps, forms, dashboards and settings screens.</p>
        <ul className="index">
          {index.components.map((c) => (
            <li key={c.name}>
              <Link href={`/docs/components/${c.name}`}>
                <strong>{c.title}</strong>
                <span>{c.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="section split">
        <div>
          <h2>One attribute changes the theme</h2>
          <p>
            Pick a color and a mode. The whole site follows, and so will your
            app.
          </p>
          <div className="row">
            <Accents />
            <ModeToggle />
          </div>
        </div>
        <Code title="app/layout.tsx">{`<html data-mode="dark" data-accent="emerald">`}</Code>
      </section>
      <section className="section split">
        <div>
          <h2>Add your first component</h2>
          <p>Run init once, then add components one at a time.</p>
        </div>
        <Command args="add button" />
      </section>
      <footer className="flex flex-wrap items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          <LogoMark size={28} />
          DD/UI
        </span>
        <span className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/docs/feedback">Suggest or report a bug</Link>
          <Email />
        </span>
      </footer>
    </main>
  );
}
