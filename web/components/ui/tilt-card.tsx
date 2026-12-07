"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum tilt in degrees. */
  max?: number;
  /** A moving shine across the surface. */
  glare?: boolean;
}

/** A card that leans toward the pointer in 3D. */
export function TiltCard({ max = 10, glare = true, className, children, ...props }: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still() || e.pointerType === "touch") return;
    const el = ref.current!, b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg) scale(1.02)`;
    el.style.setProperty("--dd-gx", `${x * 100}%`);
    el.style.setProperty("--dd-gy", `${y * 100}%`);
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} data-slot="dd-tilt-card" {...props} onPointerMove={move} onPointerLeave={leave}
      className={cn("group relative overflow-hidden rounded-3xl bg-dd-bg text-dd-text shadow-dd-raised transition-transform duration-200 ease-out will-change-transform", className)}>
      {children}
      {glare && <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--dd-gx, 50%) var(--dd-gy, 50%), color-mix(in srgb, var(--dd-text) 14%, transparent), transparent 70%)" }} />}
    </div>
  );
}
