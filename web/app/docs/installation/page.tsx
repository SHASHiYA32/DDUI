import { Command, Code } from "@/components/site/code";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Installation",
  description:
    "Install DD/UI in a Next.js, Vite or Remix project with Tailwind CSS v4 in a few minutes.",
  path: "/docs/installation",
});
export default function Page() {
  return (
    <>
      <h1>Installation</h1>
      <p className="lead">
        For a React or Next.js project that uses Tailwind CSS v4.
      </p>
      <h2>Set up once</h2>
      <p>
        This adds the theme to your global CSS and writes <code>ddui.json</code>
        .
      </p>
      <Command args="init" />
      <h2>Add only what you need</h2>
      <p>
        Each component is one file in <code>components/ui</code>. Shared helpers
        go to <code>lib</code>.
      </p>
      <Command args="add button" />
      <p>Name several to add them together:</p>
      <Command args="add input dialog toast" />
      <h2>Use it</h2>
      <Code title="page.tsx">{`import { Button } from "@/components/ui/button";

export default function Page() {
  return <Button variant="solid">Get started</Button>;
}`}</Code>
      <h2>Already using shadcn/ui?</h2>
      <p>
        Files with the same name are skipped. To keep both, choose another
        folder: <code>ddui init --dir components/dd</code>.
      </p>
    </>
  );
}
