import { Command, Code } from "@/components/site/code";
export const metadata = { title: "Installation" };
export default function Page() {
  return (<>
    <h1>Installation</h1>
    <p className="lead">Run these inside an existing React or Next.js project.</p>
    <h2>Create the config</h2><Command args="init" />
    <h2>Add components</h2>
    <p>The shared theme is added automatically.</p>
    <Command args="add button input dialog" />
    <p>Or take everything:</p>
    <Command args="add --all" />
    <h2>Paint the page</h2>
    <p>Neumorphism needs the page to share the component surface color.</p>
    <Code title="globals.css">{`body {
  background: var(--dd-bg);
  color: var(--dd-text);
}`}</Code>
    <h2>Use it</h2>
    <Code title="page.tsx">{`import { Button } from "@/components/dd/button";

export default function Page() {
  return <Button variant="solid">Get started</Button>;
}`}</Code>
    <p>If your project has no <code>@/</code> alias, use a relative path. TypeScript projects without a CSS type declaration need <code>declare module "*.css";</code> (Next.js and Vite include it).</p>
  </>);
}
