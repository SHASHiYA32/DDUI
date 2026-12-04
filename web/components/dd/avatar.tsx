"use client";
import * as React from "react";
import { cx } from "./dd-utils";
import "./dd-theme.css";
import "./avatar.css";

export interface AvatarProps { name: string; src?: string; size?: number; status?: "online" | "away" | "offline"; className?: string }

const initials = (name: string) => name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export function Avatar({ name, src, size = 44, status, className }: AvatarProps) {
  const [broken, setBroken] = React.useState<string>();
  return (
    <span className={cx("dd-avatar", className)} style={{ width: size, height: size, fontSize: size * 0.34 }} role="img" aria-label={status ? `${name}, ${status}` : name} title={name}>
      {src && broken !== src ? <img src={src} alt="" onError={() => setBroken(src)} /> : <span aria-hidden="true">{initials(name)}</span>}
      {status && <i data-status={status} />}
    </span>
  );
}

export function AvatarGroup({ people, max = 4, size = 44 }: { people: Omit<AvatarProps, "size">[]; max?: number; size?: number }) {
  const rest = people.length - max;
  return (
    <span className="dd-avatars">
      {people.slice(0, max).map((p, i) => <Avatar key={`${p.name}-${i}`} {...p} size={size} />)}
      {rest > 0 && <span className="dd-avatar" style={{ width: size, height: size, fontSize: size * 0.32 }} role="img" aria-label={`${rest} more`}><span aria-hidden="true">+{rest}</span></span>}
    </span>
  );
}
