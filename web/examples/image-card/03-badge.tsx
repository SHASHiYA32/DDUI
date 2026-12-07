// title: Badge and extra content
// description: badge sits on top of the picture. Children appear under the text, so you can add a price or a button.
import { ImageCard } from "@/components/ui/image-card";

const scene = (a: string, b: string, shape: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/>${shape}</svg>`)}`;

const photos = [
  scene("#6d5efc", "#c3b8ff", `<circle cx="560" cy="190" r="140" fill="#fff" opacity=".4"/><path d="M0 600 L220 320 L420 520 L560 400 L800 600Z" fill="#2b2470" opacity=".55"/>`),
  scene("#0ea5a4", "#bbf7d0", `<circle cx="220" cy="180" r="90" fill="#fff" opacity=".5"/><path d="M0 600 L300 280 L560 600Z" fill="#064e3b" opacity=".45"/><path d="M300 600 L560 360 L800 600Z" fill="#065f46" opacity=".5"/>`),
  scene("#f97316", "#fde68a", `<circle cx="400" cy="300" r="170" fill="#fff" opacity=".45"/><rect y="440" width="800" height="160" fill="#7c2d12" opacity=".4"/>`),
  scene("#ec4899", "#fbcfe8", `<rect x="140" y="140" width="300" height="300" rx="60" fill="#fff" opacity=".4"/><circle cx="560" cy="380" r="120" fill="#831843" opacity=".35"/>`),
];

export default function Example() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-6">
      <ImageCard effect="reveal" src={photos[2]} alt="A glowing sun over warm fields" title="Golden hour" description="Evening light, five stops." badge="New" aspect="4/5">
        <span className="mt-1 text-sm font-bold">From $29</span>
      </ImageCard>
      <ImageCard effect="shine" src={photos[3]} alt="Pink shapes on a soft background" title="Soft shapes" badge="Popular" aspect="4/5" />
    </div>
  );
}
