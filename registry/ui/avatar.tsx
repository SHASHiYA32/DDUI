"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps { name: string; src?: string; size?: number; status?: "online" | "away" | "offline"; className?: string; style?: React.CSSProperties }

const initials = (name: string) => name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const dots = { online: "bg-emerald-500", away: "bg-amber-500", offline: "bg-dd-muted" };
const base = "relative inline-grid shrink-0 place-items-center rounded-full bg-dd-bg p-[3px] font-extrabold text-dd-accent-ink shadow-dd-raised-sm";

export function Avatar({ name, src, size = 44, status, className, style }: AvatarProps) {
  const [broken, setBroken] = React.useState<string>();
  return (
    <span data-slot="dd-avatar" role="img" aria-label={status ? `${name}, ${status}` : name} title={name} style={{ width: size, height: size, fontSize: size * 0.34, ...style }} className={cn(base, className)}>
      {src && broken !== src ? <img src={src} alt="" onError={() => setBroken(src)} className="size-full rounded-full object-cover" /> : <span aria-hidden="true">{initials(name)}</span>}
      {status && <i className={cn("absolute bottom-0 right-0 size-[28%] rounded-full border-2 border-dd-bg", dots[status])} />}
    </span>
  );
}

export function AvatarGroup({ people, max = 4, size = 44 }: { people: Omit<AvatarProps, "size">[]; max?: number; size?: number }) {
  const rest = people.length - max;
  // Hovering only lifts an avatar, so the row never changes width or pushes its neighbours.
  const overlap = "-ml-[7px] ring-2 ring-dd-bg transition-transform duration-300 ease-dd-spring hover:z-20! hover:-translate-y-1";
  return (
    <span data-slot="dd-avatar-group" className="isolate inline-flex pl-[7px]">
      {people.slice(0, max).map((p, i) => <Avatar key={`${p.name}-${i}`} {...p} size={size} style={{ zIndex: max - i }} className={cn(overlap, p.className)} />)}
      {rest > 0 && <span role="img" aria-label={`${rest} more`} style={{ width: size, height: size, fontSize: size * 0.32 }} className={cn(base, overlap)}><span aria-hidden="true">+{rest}</span></span>}
    </span>
  );
}
