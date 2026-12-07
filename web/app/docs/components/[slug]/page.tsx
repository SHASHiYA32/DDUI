import index from "@/lib/generated/index.json";
import { ComponentDoc } from "@/components/site/component-doc";
import { JsonLd } from "@/components/site/json-ld";
import { SITE, absolute, breadcrumbs, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return index.components.find((c) => c.name === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () =>
  index.components.map((c) => ({ slug: c.name }));
export async function generateMetadata(props: Props) {
  const c = await find(props);
  return pageMeta({
    title: `${c.title}: React component`,
    description: `${c.description} Free ${c.title} component for React and Tailwind CSS with live examples, props and copy-paste source.`,
    path: `/docs/components/${c.name}`,
  });
}

export default async function Page(props: Props) {
  const c = await find(props);
  const path = `/docs/components/${c.name}`;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Components", path: "/docs/components" },
            { name: c.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: `${c.title}: React component`,
            description: c.description,
            url: absolute(path),
            inLanguage: "en",
            isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
          },
        ]}
      />
      <h1>{c.title}</h1>
      <p className="lead">{c.description}</p>
      <ComponentDoc key={c.name} name={c.name} />
    </>
  );
}
