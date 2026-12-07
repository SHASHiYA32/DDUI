import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-marquee-x{to{transform:translateX(calc(-100% - var(--dd-gap)))}}
@keyframes dd-fx-marquee-y{to{transform:translateY(calc(-100% - var(--dd-gap)))}}
.dd-fx-track{animation:dd-fx-marquee-x var(--dd-duration) linear infinite}
.dd-fx-track[data-vertical]{animation-name:dd-fx-marquee-y}
.dd-fx-track[data-reverse]{animation-direction:reverse}
.dd-fx-marquee:hover .dd-fx-track[data-pause],.dd-fx-marquee:focus-within .dd-fx-track[data-pause]{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.dd-fx-track{animation:none}}`;

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean;
  vertical?: boolean;
  pauseOnHover?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  /** Space between items, in pixels. */
  gap?: number;
  /** Fades the edges. */
  fade?: boolean;
  /** How many copies to render. Raise it when the content is short. */
  repeat?: number;
}

/** An endless, seamless scroll of anything. */
export function Marquee({ reverse, vertical, pauseOnHover = true, duration = 30, gap = 16, fade = true, repeat = 2, className, style, children, ...props }: MarqueeProps) {
  const edge = `linear-gradient(to ${vertical ? "bottom" : "right"}, transparent, #000 12%, #000 88%, transparent)`;
  return (
    <div data-slot="dd-marquee" {...props} style={{ ...style, gap, ["--dd-gap" as string]: `${gap}px`, ["--dd-duration" as string]: `${duration}s`, ...(fade && { maskImage: edge, WebkitMaskImage: edge }) }}
      className={cn("dd-fx-marquee flex overflow-hidden", vertical ? "flex-col" : "flex-row", className)}>
      <style>{css}</style>
      {Array.from({ length: Math.max(2, repeat) }, (_, i) => (
        <div key={i} aria-hidden={i > 0 || undefined} data-vertical={vertical || undefined} data-reverse={reverse || undefined} data-pause={pauseOnHover || undefined} style={{ gap }}
          className={cn("dd-fx-track flex shrink-0 items-center justify-around", vertical ? "min-h-full flex-col" : "min-w-full")}>{children}</div>
      ))}
    </div>
  );
}
