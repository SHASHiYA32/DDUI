import { Code } from "@/components/site/code";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "CLI",
  description:
    "Use npx ddui-cli to set up the theme and add components or page templates to your React project.",
  path: "/docs/cli",
});
export default function Page() {
  return (
    <>
      <h1>CLI</h1>
      <p className="lead">
        The installer copies source files into your project.
      </p>
      <h2>Commands</h2>
      <Code title="Terminal">{`npx ddui-cli init
npx ddui-cli list
npx ddui-cli add button tabs
npx ddui-cli add button --overwrite`}</Code>
      <p>
        Existing files are skipped unless you pass <code>--overwrite</code>, so
        your edits are safe.
      </p>
      <p>
        Only the components you name are installed, plus the helpers they
        import. Run <code>init --overwrite</code> to refresh the theme block
        after an update.
      </p>
      <h2>Hosted registry</h2>
      <Code title="Terminal">{`npx ddui-cli add button --registry https://your-site.com/r`}</Code>
      <p>
        Only use a registry you trust: its files are written into your project.
      </p>
    </>
  );
}
