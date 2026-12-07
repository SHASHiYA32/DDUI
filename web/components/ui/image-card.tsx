"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export type ImageCardEffect = "zoom" | "reveal" | "blur" | "shine" | "lift" | "tilt";

export interface ImageCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  src: string;
  /** Describe the picture. Use an empty string if it is only decoration. */
  alt: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  badge?: React.ReactNode;
  /** Hover animation. */
  effect?: ImageCardEffect;
  /** CSS aspect ratio, such as "4/3" or "1". */
  aspect?: string;
  /** Makes the whole card a link. */
  href?: string;
}

const touch = "[@media(hover:none)]:";

export function ImageCard({ src, alt, title, description, badge, effect = "zoom", aspect = "4/3", href, className, children, style, ...props }: ImageCardProps) {
  const frame = React.useRef<HTMLElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = frame.current;
    if (effect !== "tilt" || !el || e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ic-rx", `${(-y * 12).toFixed(2)}deg`);
    el.style.setProperty("--ic-ry", `${(x * 12).toFixed(2)}deg`);
    el.style.setProperty("--ic-gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--ic-gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const reset = () => { frame.current?.style.removeProperty("--ic-rx"); frame.current?.style.removeProperty("--ic-ry"); };

  const img = cn(
    "absolute inset-0 size-full object-cover transition duration-700 ease-dd-out",
    effect === "zoom" && "group-hover/ic:scale-110 group-focus-visible/ic:scale-110",
    effect === "reveal" && "group-hover/ic:scale-105 group-focus-visible/ic:scale-105",
    effect === "blur" && "group-hover/ic:scale-110 group-hover/ic:blur-sm group-hover/ic:brightness-50 group-focus-visible/ic:blur-sm group-focus-visible/ic:brightness-50",
    effect === "lift" && "grayscale-[0.85] group-hover/ic:grayscale-0 group-focus-visible/ic:grayscale-0",
    effect === "shine" && "group-hover/ic:scale-105",
  );
  const shade = "absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent";
  const Tag = (href ? "a" : "figure") as React.ElementType;

  return (
    <Tag
      ref={frame}
      href={href}
      data-slot="dd-image-card"
      data-effect={effect}
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ aspectRatio: aspect, ...(effect === "tilt" ? { transform: "perspective(900px) rotateX(var(--ic-rx,0deg)) rotateY(var(--ic-ry,0deg))" } : {}), ...style }}
      className={cn(
        "group/ic relative m-0 block w-full overflow-hidden rounded-3xl bg-dd-bg text-white no-underline shadow-dd-raised transition duration-500 ease-dd-out focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink",
        effect === "lift" && "hover:-translate-y-2 hover:shadow-dd-float",
        effect === "tilt" && "will-change-transform [transition-duration:150ms] hover:shadow-dd-float",
        className,
      )}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" draggable={false} className={img} />

      {effect === "shine" && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-none group-hover/ic:animate-[dd-ic-shine_900ms_var(--dd-ease)_both]" />}
      {effect === "tilt" && <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/ic:opacity-100" style={{ background: "radial-gradient(circle at var(--ic-gx,50%) var(--ic-gy,50%), rgb(255 255 255 / 0.28), transparent 55%)" }} />}

      {badge && <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-black/45 px-3 py-1 text-xs font-bold text-white backdrop-blur-md transition duration-500 ease-dd-out group-hover/ic:-translate-y-1">{badge}</span>}

      {effect === "blur" ? (
        <div className="absolute inset-0 z-10 grid content-center justify-items-center gap-2 p-6 text-center opacity-0 transition duration-500 ease-dd-out group-hover/ic:opacity-100 group-focus-visible/ic:opacity-100 [@media(hover:none)]:opacity-100">
          {title && <strong className="text-xl">{title}</strong>}
          {description && <span className="text-sm text-white/85">{description}</span>}
          {children}
        </div>
      ) : effect === "reveal" ? (
        <>
          <span aria-hidden="true" className={cn(shade, "transition-opacity duration-500 group-hover/ic:opacity-0")} />
          {title && <strong className="absolute inset-x-0 bottom-0 z-10 p-5 text-lg transition duration-500 ease-dd-out group-hover/ic:translate-y-full group-hover/ic:opacity-0 [@media(hover:none)]:hidden">{title}</strong>}
          <div className="absolute inset-0 z-10 grid translate-y-full content-end gap-2 bg-gradient-to-t from-black/85 via-black/60 to-black/10 p-5 transition duration-500 ease-dd-out group-hover/ic:translate-y-0 group-focus-visible/ic:translate-y-0 [@media(hover:none)]:translate-y-0">
            {title && <strong className="text-lg">{title}</strong>}
            {description && <span className="text-sm text-white/85">{description}</span>}
            {children}
          </div>
        </>
      ) : (
        <>
          <span aria-hidden="true" className={shade} />
          <div className={cn("absolute inset-x-0 bottom-0 z-10 grid gap-1 p-5", effect === "zoom" && "transition duration-500 ease-dd-out group-hover/ic:-translate-y-1")}>
            {title && <strong className="text-lg">{title}</strong>}
            {description && (
              <span className={cn("grid text-sm text-white/85 transition-all duration-500 ease-dd-out", effect === "zoom" ? `grid-rows-[0fr] opacity-0 group-hover/ic:grid-rows-[1fr] group-hover/ic:opacity-100 group-focus-visible/ic:grid-rows-[1fr] group-focus-visible/ic:opacity-100 ${touch}grid-rows-[1fr] ${touch}opacity-100` : "")}>
                <span className="overflow-hidden">{description}</span>
              </span>
            )}
            {children}
          </div>
        </>
      )}

      <style>{`@keyframes dd-ic-shine{from{transform:translateX(0) skewX(-20deg);opacity:1}to{transform:translateX(520%) skewX(-20deg);opacity:1}}@media (prefers-reduced-motion:reduce){[data-slot="dd-image-card"],[data-slot="dd-image-card"] *{transition-duration:0.01ms!important;animation:none!important}}`}</style>
    </Tag>
  );
}
