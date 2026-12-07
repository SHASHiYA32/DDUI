import { Gallery } from "@/components/site/gallery";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({
  title: "All React components",
  description:
    "Browse every DD/UI component with a live preview: buttons, forms, carousel, navbar, data table, AI chat, animated effects and more.",
  path: "/docs/components",
});
export default function Page() {
  return (
    <>
      <h1>Components</h1>
      <p className="lead">
        Try each one here, then open it for the install command and source.
      </p>
      <Gallery />
    </>
  );
}
