// title: Numbers inside the answer
// description: Place Citation markers next to claims and list the same sources underneath.
import { Citation, Sources, type Source } from "@/components/ui/sources";

const sources: Source[] = [
  { title: "Tailwind CSS", url: "https://tailwindcss.com/docs" },
  { title: "Next.js", url: "https://nextjs.org/docs" },
];

export default function Example() {
  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-4">
      <p className="m-0 leading-loose">
        Style with utility classes<Citation index={1} source={sources[0]} /> and
        route with the App Router<Citation index={2} source={sources[1]} />.
      </p>
      <Sources items={sources} />
    </div>
  );
}
