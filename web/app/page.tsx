import Link from "next/link";
import index from "@/lib/generated/index.json";
import { Command, Code } from "@/components/site/code";
import { Showcase } from "@/components/site/showcase";
import { Accents, ModeToggle } from "@/components/site/theme";

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div>
          <h1>Soft interfaces for serious products.</h1>
          <p>{index.components.length} animated React components in a clean neumorphic style, with light mode, dark mode and five color themes. Install only the ones you need: each is a single file you own.</p>
          <div className="row">
            <Link className="cta cta-solid" href="/docs/components">Browse components</Link>
            <Link className="cta" href="/docs/installation">Get started</Link>
          </div>
        </div>
        <Command args="add button" />
      </section>
      <Showcase />
      <section className="section">
        <h2>Every component</h2>
        <p>Built for forms, dashboards and settings screens.</p>
        <ul className="index">
          {index.components.map((c) => <li key={c.name}><Link href={`/docs/components/${c.name}`}><strong>{c.title}</strong><span>{c.description}</span></Link></li>)}
        </ul>
      </section>
      <section className="section split">
        <div>
          <h2>One attribute changes the theme</h2>
          <p>Pick a color and a mode. The whole site follows, and so will your app.</p>
          <div className="row"><Accents /><ModeToggle /></div>
        </div>
        <Code title="app/layout.tsx">{`<html data-mode="dark" data-accent="emerald">`}</Code>
      </section>
      <footer>DD/UI is open source in the making.</footer>
    </main>
  );
}
