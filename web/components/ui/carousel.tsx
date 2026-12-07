"use client";
import * as React from "react";
import { useControllable } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export type CarouselEffect = "slide" | "fade" | "zoom" | "flip" | "coverflow" | "stack";

export interface CarouselProps {
  /** One child per slide. */
  children: React.ReactNode;
  effect?: CarouselEffect;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Milliseconds between slides. 0 turns autoplay off. */
  autoplay?: number;
  loop?: boolean;
  arrows?: boolean;
  dots?: boolean;
  pauseOnHover?: boolean;
  /** CSS aspect ratio of the stage. */
  aspect?: string;
  /** Slide width in percent. Used by coverflow and stack. */
  slideWidth?: number;
  /** Names the carousel for screen readers. */
  label: string;
  className?: string;
}

function place(effect: CarouselEffect, d: number): React.CSSProperties {
  const a = Math.abs(d);
  switch (effect) {
    case "fade": return { opacity: d === 0 ? 1 : 0 };
    case "zoom": return { opacity: d === 0 ? 1 : 0, transform: `scale(${d === 0 ? 1 : d > 0 ? 1.2 : 0.8})` };
    case "flip": return { opacity: a >= 1 ? 0 : 1, transform: `rotateY(${d * 90}deg)`, backfaceVisibility: "hidden" };
    case "coverflow": return { opacity: a > 2 ? 0 : 1 - a * 0.22, transform: `translateX(${d * 56}%) translateZ(${-a * 160}px) rotateY(${-d * 38}deg)`, zIndex: 10 - Math.round(a) };
    case "stack":
      return d < 0
        ? { opacity: 0, transform: "translateX(-115%) rotate(-10deg)", zIndex: 1 }
        : { opacity: d > 3 ? 0 : 1 - d * 0.18, transform: `translateX(${d * 9}%) scale(${1 - d * 0.08})`, zIndex: 10 - Math.round(d) };
    default: return { transform: `translateX(${d * 100}%)` };
  }
}

export function Carousel({ children, effect = "slide", index, defaultIndex = 0, onIndexChange, autoplay = 0, loop = true, arrows = true, dots = true, pauseOnHover = true, aspect = "16/9", slideWidth, label, className }: CarouselProps) {
  const slides = React.Children.toArray(children);
  const n = slides.length;
  const [current, setCurrent] = useControllable(index, defaultIndex, onIndexChange);
  const at = Math.min(Math.max(current, 0), Math.max(n - 1, 0));
  const [playing, setPlaying] = React.useState(autoplay > 0);
  const [hold, setHold] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  const drag = React.useRef<{ x: number; id: number } | null>(null);
  const width = slideWidth ?? (effect === "coverflow" ? 58 : effect === "stack" ? 72 : 100);

  React.useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  const go = React.useCallback((to: number) => {
    if (n === 0) return;
    if (loop) setCurrent(((to % n) + n) % n);
    else setCurrent(Math.min(Math.max(to, 0), n - 1));
  }, [loop, n, setCurrent]);

  const running = autoplay > 0 && playing && !hold && !reduced && n > 1;
  React.useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(at + 1), autoplay);
    return () => window.clearTimeout(t);
  }, [running, at, autoplay, go]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(n - 1); }
  };

  const offset = (i: number) => {
    let d = i - at;
    if (loop && n > 1) { if (d > n / 2) d -= n; else if (d < -n / 2) d += n; }
    return d;
  };

  const arrow = "absolute top-1/2 z-20 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-dd-bg text-dd-text shadow-dd-raised-sm transition duration-200 ease-dd-out hover:text-dd-accent-ink enabled:active:shadow-dd-inset disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink";
  const icon = "size-5 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      data-slot="dd-carousel"
      data-effect={effect}
      onKeyDown={onKey}
      onPointerEnter={() => pauseOnHover && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
      className={cn("grid w-full gap-4", className)}
    >
      <div className="relative">
        <div
          style={{ aspectRatio: aspect, perspective: effect === "slide" || effect === "fade" || effect === "zoom" ? undefined : "1200px" }}
          className={cn("relative w-full touch-pan-y select-none rounded-3xl", ["slide", "fade", "zoom", "flip", "stack"].includes(effect) && "overflow-hidden", effect === "coverflow" && "overflow-x-clip", "shadow-dd-inset")}
          onPointerDown={(e) => { drag.current = { x: e.clientX, id: e.pointerId }; }}
          onPointerUp={(e) => {
            const s = drag.current; drag.current = null;
            if (!s || s.id !== e.pointerId) return;
            const dx = e.clientX - s.x;
            if (Math.abs(dx) > 48) go(at + (dx < 0 ? 1 : -1));
          }}
          onPointerCancel={() => { drag.current = null; }}
        >
          <div aria-live={running ? "off" : "polite"} className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {slides.map((slide, i) => {
              const d = offset(i);
              const far = Math.abs(d) > (effect === "stack" ? 3 : effect === "coverflow" ? 2 : 1);
              return (
                <div
                  key={i}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}`}
                  aria-hidden={d !== 0 || undefined}
                  ref={(el) => { if (el) (el as HTMLElement & { inert: boolean }).inert = d !== 0; }}
                  style={{ ...place(effect, d), width: `${width}%`, left: `${(100 - width) / 2}%`, transitionDuration: reduced ? "0ms" : undefined, visibility: far ? "hidden" : undefined }}
                  className="absolute inset-y-0 overflow-hidden rounded-3xl transition-[transform,opacity,visibility] duration-700 ease-dd-out"
                >
                  {slide}
                </div>
              );
            })}
          </div>
        </div>

        {arrows && n > 1 && (
          <>
            <button type="button" aria-label="Previous slide" className={cn(arrow, "left-3")} disabled={!loop && at === 0} onClick={() => go(at - 1)}><svg aria-hidden="true" viewBox="0 0 24 24" className={icon}><path d="M15 6l-6 6 6 6" /></svg></button>
            <button type="button" aria-label="Next slide" className={cn(arrow, "right-3")} disabled={!loop && at === n - 1} onClick={() => go(at + 1)}><svg aria-hidden="true" viewBox="0 0 24 24" className={icon}><path d="M9 6l6 6-6 6" /></svg></button>
          </>
        )}
      </div>

      {(dots || autoplay > 0) && n > 1 && (
        <div className="flex items-center justify-center gap-3">
          {autoplay > 0 && (
            <button type="button" aria-label={playing ? "Pause autoplay" : "Start autoplay"} onClick={() => setPlaying((p) => !p)} className="grid size-8 cursor-pointer place-items-center rounded-full bg-dd-bg text-dd-text shadow-dd-raised-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 fill-current">{playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}</svg>
            </button>
          )}
          {dots && (
            <div className="flex items-center gap-2">
              {slides.map((_, i) => (
                <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === at || undefined} onClick={() => go(i)}
                  className="group grid h-6 cursor-pointer place-items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-dd-accent-ink rounded-full">
                  <span className={cn("block h-2.5 rounded-full transition-all duration-500 ease-dd-spring", i === at ? "w-7 bg-[image:var(--dd-fill)] shadow-dd-glow" : "w-2.5 bg-dd-line group-hover:bg-dd-muted")} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
