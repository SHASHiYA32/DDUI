// title: Links with pictures
// description: Add href and the whole item becomes a link that lifts on hover. ItemMedia variant="image" crops a picture.
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const scene = (a: string, b: string, shape: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/>${shape}</svg>`)}`;

const posts = [
  { title: "Designing soft interfaces", text: "5 min read", src: scene("#6d5efc", "#c3b8ff", `<circle cx="560" cy="200" r="150" fill="#fff" opacity=".35"/>`) },
  { title: "Motion that helps", text: "7 min read", src: scene("#0ea5a4", "#a7f3d0", `<rect x="160" y="200" width="420" height="260" rx="40" fill="#fff" opacity=".35"/>`) },
  { title: "Accessible by default", text: "4 min read", src: scene("#f97316", "#fde68a", `<circle cx="300" cy="320" r="190" fill="#fff" opacity=".35"/>`) },
];

export default function Example() {
  return (
    <ItemGroup className="w-full">
      {posts.map((p) => (
        <Item key={p.title} variant="raised" href="#">
          <ItemMedia variant="image"><img src={p.src} alt="" /></ItemMedia>
          <ItemContent><ItemTitle>{p.title}</ItemTitle><ItemDescription>{p.text}</ItemDescription></ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}
