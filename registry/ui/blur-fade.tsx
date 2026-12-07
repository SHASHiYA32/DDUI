"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface BlurFadeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Seconds to wait once visible, for staggering. */
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  /** Distance to travel, in pixels. */
  offset?: number;
  /** Play again every time it scrolls into view. */
  repeat?: boolean;
}

const from = (d: string, n: number) => (d === "up" ? `translateY(${n}px)` : d === "down" ? `translateY(${-n}px)` : d === "left" ? `translateX(${n}px)` : `translateX(${-n}px)`);

/** Fades, unblurs and slides its content in when it scrolls into view. */
export function BlurFade({ delay = 0, direction = "up", offset = 18, repeat, className, style, children, ...props }: BlurFadeProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); if (!repeat) io.disconnect(); } else if (repeat) setShown(false); }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [repeat]);
  return (
    <div ref={ref} data-slot="dd-blur-fade" {...props} className={cn("transition-[opacity,transform,filter] duration-700 ease-dd-out", className)}
      style={{ ...style, transitionDelay: `${delay}s`, opacity: shown ? 1 : 0, filter: shown ? "blur(0)" : "blur(8px)", transform: shown ? "none" : from(direction, offset) }}>{children}</div>
  );
}
