import Link from "next/link";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "Introduction",
  description:
    "What DD/UI is and how it works: copy the source of soft React components into your project and own every file.",
  path: "/docs",
});
export default function Page() {
  return (
    <>
      <h1>Introduction</h1>
      <p className="lead">
        DD/UI is a set of animated, soft UI components for React. You copy the
        ones you need into your own codebase.
      </p>
      <h2>Principles</h2>
      <ul>
        <li>
          Depth comes from light and shadow. Text and accents keep strong
          contrast so controls stay readable.
        </li>
        <li>Motion answers what the user did.</li>
        <li>
          One file per component, styled with Tailwind classes, as in shadcn/ui.
        </li>
        <li>
          Keyboard support, visible focus and reduced motion are built in.
        </li>
      </ul>
      <h2>Requirements</h2>
      <p>
        React 18 or newer, Tailwind CSS v4, and Node.js 18 or newer for the
        installer. Current evergreen browsers.
      </p>
      <p>
        <Link href="/docs/installation">Install DD/UI</Link>
      </p>
    </>
  );
}
