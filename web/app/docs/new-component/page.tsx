import { Code } from "@/components/site/code";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Add a component",
  description: "How to add your own component to the DD/UI registry.",
  path: "/docs/new-component",
});
export default function Page() {
  return (
    <>
      <h1>Add a component</h1>
      <p className="lead">For maintainers of DD/UI.</p>
      <h2>Write and register</h2>
      <p>
        Create <code>registry/ui/your-name.tsx</code>, styled with Tailwind,
        then add an entry.
      </p>
      <Code title="registry/registry.json">{`{
  "name": "date-picker",
  "title": "Date Picker",
  "group": "Forms",
  "description": "One sentence about what it does.",
  "files": ["ui/date-picker.tsx"],
  "dependencies": [],
  "registryDependencies": ["utils"]
}`}</Code>
      <h2>Document it</h2>
      <p>
        Add a demo, example code and props under the same name in{" "}
        <code>web/components/site/demos.tsx</code>. The page, sidebar and
        gallery are generated.
      </p>
      <h2>Build and publish</h2>
      <Code title="Terminal">{`npm run build
npm publish -w ddui-cli`}</Code>
    </>
  );
}
