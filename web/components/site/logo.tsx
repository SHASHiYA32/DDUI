"use client";
import * as React from "react";

const back = "M19.5 12H29a15 15 0 0 1 0 30H11z";
const front = "M27.5 22H38a15 15 0 0 1 0 30H19z";

export function LogoMark({ size = 36 }: { size?: number }) {
  const id = React.useId();
  const fill = `url(#${id})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="64"
          y2="64"
        >
          <stop offset="0" style={{ stopColor: "var(--dd-accent)" }} />
          <stop offset="1" style={{ stopColor: "var(--dd-accent-2)" }} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="19" fill={fill} />
      <path d={back} fill="#fff" opacity=".5" />
      <path
        d={front}
        fill="#fff"
        stroke={fill}
        strokeWidth="3"
        paintOrder="stroke"
      />
    </svg>
  );
}
