// title: Fade with autoplay
// description: autoplay is the time in milliseconds. It pauses on hover and focus, and a pause button is shown.
import { Carousel } from "@/components/ui/carousel";

const slides = [
  ["#6d5efc", "#a78bfa", "Soft by design", "Calm shapes and gentle depth."],
  ["#0ea5a4", "#34d399", "Made to move", "Animations that explain, not distract."],
  ["#f97316", "#fbbf24", "Yours to own", "Copy the file and edit anything."],
  ["#ec4899", "#f472b6", "Open to everyone", "Keyboard and screen reader friendly."],
] as const;

export default function Example() {
  return (
    <Carousel label="Highlights, fade" effect="fade" autoplay={3500}>
      {slides.map(([a, b, title, text]) => (
        <div key={title} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} className="grid size-full content-center justify-items-center gap-2 p-8 text-center text-white">
          <h3 className="m-0 text-2xl font-extrabold sm:text-4xl">{title}</h3>
          <p className="m-0 max-w-sm text-white/90">{text}</p>
        </div>
      ))}
    </Carousel>
  );
}
