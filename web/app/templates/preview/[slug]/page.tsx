import { notFound } from "next/navigation";
import templates from "@/lib/generated/templates.json";
import { templateComponents } from "@/lib/generated/template-map";

export const dynamicParams = false;
export const generateStaticParams = () => templates.map((t) => ({ slug: t.name }));
export const metadata = { title: "Template preview", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const Template = templateComponents[slug];
  if (!Template) notFound();
  // Covers the site header so the template is shown on its own.
  return <div className="tpl-preview"><Template /></div>;
}
