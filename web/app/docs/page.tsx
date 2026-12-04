import Link from "next/link";
export const metadata = { title: "Introduction" };
export default function Page() {
  return (<>
    <h1>Introduction</h1>
    <p className="lead">DD/UI is a set of animated, soft UI components for React. You copy the ones you need into your own codebase.</p>
    <h2>Principles</h2>
    <ul>
      <li>Depth comes from light and shadow. Text and accents keep strong contrast so controls stay readable.</li>
      <li>Motion answers what the user did.</li>
      <li>No runtime dependency beyond React. Styling is plain CSS.</li>
      <li>Keyboard support, visible focus and reduced motion are built in.</li>
    </ul>
    <h2>Requirements</h2>
    <p>React 18 or newer, Node.js 18 or newer for the installer, and a bundler that can import CSS from components, such as Next.js App Router or Vite. Current evergreen browsers.</p>
    <p><Link href="/docs/installation">Install DD/UI</Link></p>
  </>);
}
