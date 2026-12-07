import { notFound } from "next/navigation";
import templates from "@/lib/generated/templates.json";
import { TemplateView } from "@/components/site/template-view";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => templates.map((t) => ({ slug: t.name }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = templates.find((x) => x.name === slug);
  return pageMeta({ title: `${t?.title ?? "Template"}: React template`, description: `${t?.description ?? ""} Free React and Tailwind CSS template with live preview and copy-paste code.`, path: `/templates/${t?.name ?? ""}` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = templates.find((x) => x.name === slug);
  if (!t) notFound();
  return (
    <main className="tpl-page">
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Templates", path: "/templates" }, { name: t.title, path: `/templates/${t.name}` }])} />
      <p className="eyebrow"><a href="/templates/">Templates</a></p>
      <h1>{t.title}</h1>
      <p className="lead">{t.description}</p>
      <TemplateView slug={t.name} title={t.title} code={t.code} file={`${t.name}.tsx`} />
      <h2>Components it uses</h2>
      <p className="lead">These are added for you with the template.</p>
      <ul className="tpl-uses">{t.registryDependencies.map((d) => <li key={d}><a href={`/docs/components/${d}/`}>{d}</a></li>)}</ul>
    </main>
  );
}
