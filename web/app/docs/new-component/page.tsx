import { Code } from "@/components/site/code";
export const metadata = { title: "Add a component" };
export default function Page() {
  return (<>
    <h1>Add a component</h1>
    <p className="lead">For maintainers of DD/UI.</p>
    <h2>Write and register</h2>
    <p>Create <code>registry/your-name/</code> with a TSX and CSS file, then add an entry.</p>
    <Code title="registry/registry.json">{`{
  "name": "date-picker",
  "title": "Date Picker",
  "group": "Forms",
  "description": "One sentence about what it does.",
  "files": ["date-picker/date-picker.tsx", "date-picker/date-picker.css"],
  "dependencies": [],
  "registryDependencies": ["theme"]
}`}</Code>
    <h2>Document it</h2>
    <p>Add a demo, example code and props under the same name in <code>web/components/site/demos.tsx</code>. The page, sidebar and gallery are generated.</p>
    <h2>Build and publish</h2>
    <Code title="Terminal">{`npm run build
npm publish -w ddui-cli`}</Code>
  </>);
}
