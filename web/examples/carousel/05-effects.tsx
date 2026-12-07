// title: Try every effect
// description: The effects are slide, fade, zoom, flip, coverflow and stack. Switch between them here.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Carousel, type CarouselEffect } from "@/components/ui/carousel";

const slides = [
  ["#6d5efc", "#a78bfa", "Soft by design", "Calm shapes and gentle depth."],
  ["#0ea5a4", "#34d399", "Made to move", "Animations that explain, not distract."],
  ["#f97316", "#fbbf24", "Yours to own", "Copy the file and edit anything."],
  ["#ec4899", "#f472b6", "Open to everyone", "Keyboard and screen reader friendly."],
] as const;

const effects: CarouselEffect[] = ["slide", "fade", "zoom", "flip", "coverflow", "stack"];

export default function Example() {
  const [effect, setEffect] = React.useState<CarouselEffect>("zoom");
  return (
    <div className="grid w-full gap-6">
      <div className="flex justify-center overflow-x-auto p-2">
        <ButtonGroup aria-label="Effect">
          {effects.map((e) => (
            <Button key={e} size="sm" variant="ghost" aria-pressed={effect === e} onClick={() => setEffect(e)} className={effect === e ? "text-dd-accent-ink! shadow-dd-inset!" : ""}>{e}</Button>
          ))}
        </ButtonGroup>
      </div>
      <Carousel key={effect} label="Effects" effect={effect} aspect="16/9">
        {slides.map(([a, b, title]) => (
          <div key={title} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} className="grid size-full place-items-center p-6 text-center text-2xl font-extrabold text-white sm:text-4xl">{title}</div>
        ))}
      </Carousel>
    </div>
  );
}
