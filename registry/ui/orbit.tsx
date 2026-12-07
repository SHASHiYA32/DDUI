import * as React from "react";
import { cn } from "@/lib/utils";

const css = `@keyframes dd-fx-spin{to{transform:rotate(360deg)}}
@keyframes dd-fx-unspin{to{transform:rotate(-360deg)}}
@media (prefers-reduced-motion:reduce){.dd-fx-orbit *{animation:none!important}}`;

export interface OrbitProps {
  /** Each child travels around the ring. */
  children: React.ReactNode;
  /** Shown in the middle. */
  center?: React.ReactNode;
  radius?: number;
  /** Seconds per lap. */
  duration?: number;
  reverse?: boolean;
  /** Size of each orbiting item, in pixels. */
  itemSize?: number;
  ring?: boolean;
  className?: string;
}

/** Items that circle a center and stay upright while they move. */
export function Orbit({ children, center, radius = 110, duration = 24, reverse, itemSize = 48, ring = true, className }: OrbitProps) {
  const items = React.Children.toArray(children);
  const box = radius * 2 + itemSize;
  const dir = reverse ? "reverse" : "normal";
  return (
    <div data-slot="dd-orbit" className={cn("dd-fx-orbit relative grid max-w-full place-items-center", className)} style={{ width: box, height: box }}>
      <style>{css}</style>
      {ring && <i aria-hidden="true" className="absolute rounded-full border border-dashed border-dd-line" style={{ width: radius * 2, height: radius * 2 }} />}
      <div className="relative z-10">{center}</div>
      <div className="absolute inset-0" style={{ animation: `dd-fx-spin ${duration}s linear infinite ${dir}` }}>
        {items.map((item, i) => {
          const angle = (360 / items.length) * i;
          return (
            <div key={i} className="absolute left-1/2 top-1/2" style={{ width: itemSize, height: itemSize, margin: -itemSize / 2, transform: `rotate(${angle}deg) translateX(${radius}px) rotate(${-angle}deg)` }}>
              <div className="grid size-full place-items-center" style={{ animation: `dd-fx-unspin ${duration}s linear infinite ${dir}` }}>{item}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
