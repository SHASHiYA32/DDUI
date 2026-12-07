import { Code } from "@/components/site/code";
import { Accents, ModeToggle } from "@/components/site/theme";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Theming",
  description:
    "Switch between light and dark mode and five accent colors with one attribute. Customize the DD/UI design tokens.",
  path: "/docs/theming",
});
export default function Page() {
  return (
    <>
      <h1>Theming</h1>
      <p className="lead">Two attributes control the look. Try them here.</p>
      <div className="row">
        <Accents />
        <ModeToggle />
      </div>
      <h2>Mode and color</h2>
      <Code title="HTML">{`<html data-mode="dark" data-accent="ocean">`}</Code>
      <p>
        Without these attributes, the mode follows the system setting. Modes are{" "}
        <code>light</code> and <code>dark</code>; the same class names work too.
        Colors are <code>indigo</code>, <code>ocean</code>, <code>emerald</code>
        , <code>coral</code> and <code>violet</code>.
      </p>
      <h2>Switch at runtime</h2>
      <Code title="theme.ts">{`document.documentElement.dataset.mode = "dark";
document.documentElement.dataset.accent = "coral";`}</Code>
      <h2>Your brand color</h2>
      <p>
        Add this after the DD/UI block in your global CSS. Check contrast
        against white for the first two values.
      </p>
      <Code title="globals.css">{`:root[data-accent="brand"] {
  --dd-accent: #1d4ed8;
  --dd-accent-2: #1e40af;
  --dd-accent-ink: #1e40af;
}
:root[data-accent="brand"][data-mode="dark"] {
  --dd-accent-ink: #bfdbfe;
}`}</Code>
      <h2>Tokens</h2>
      <p>
        <code>--dd-bg</code> is the surface, <code>--dd-hi</code> and{" "}
        <code>--dd-lo</code> are the two shadow colors, and{" "}
        <code>--dd-raised</code> and <code>--dd-inset</code> build the soft
        shapes.
      </p>
    </>
  );
}
