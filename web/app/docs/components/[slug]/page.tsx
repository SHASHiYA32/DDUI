import index from "@/lib/generated/index.json";
import { ComponentDoc } from "@/components/site/component-doc";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return index.components.find((c) => c.name === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () =>
  index.components.map((c) => ({ slug: c.name }));
export async function generateMetadata(props: Props) {
  return { title: (await find(props)).title };
}

export default async function Page(props: Props) {
  const c = await find(props);
  return (
    <>
      <h1>{c.title}</h1>
      <p className="lead">{c.description}</p>
      <ComponentDoc key={c.name} name={c.name} />
    </>
  );
}
