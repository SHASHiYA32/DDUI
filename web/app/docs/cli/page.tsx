import { Code } from "@/components/site/code";
export const metadata = { title: "CLI" };
export default function Page() {
  return (<>
    <h1>CLI</h1>
    <p className="lead">The installer copies source files into your project.</p>
    <h2>Commands</h2>
    <Code title="Terminal">{`npx ddui-cli init --dir src/components/dd
npx ddui-cli list
npx ddui-cli add button tabs
npx ddui-cli add --all
npx ddui-cli add button --overwrite`}</Code>
    <p>Existing files are skipped unless you pass <code>--overwrite</code>, so your edits are safe.</p>
    <h2>Hosted registry</h2>
    <Code title="Terminal">{`npx ddui-cli add button --registry https://your-site.com/r`}</Code>
    <p>Only use a registry you trust: its files are written into your project.</p>
  </>);
}
