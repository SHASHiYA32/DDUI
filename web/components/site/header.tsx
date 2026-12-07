"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "./logo";
import * as React from "react";
import { Accents, ModeToggle } from "./theme";

const links = [
  ["Docs", "/docs"],
  ["Templates", "/templates"],
  ["Components", "/docs/components"],
  ["Theming", "/docs/theming"],
  ["Feedback", "/docs/feedback"],
];

function useKeyboardMode() {
  React.useEffect(() => {
    const root = document.documentElement;
    const on = (e: KeyboardEvent) => {
      if (
        [
          "Tab",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Home",
          "End",
        ].includes(e.key)
      )
        root.dataset.kbd = "";
    };
    const off = () => {
      delete root.dataset.kbd;
    };
    window.addEventListener("keydown", on, true);
    window.addEventListener("pointerdown", off, true);
    return () => {
      window.removeEventListener("keydown", on, true);
      window.removeEventListener("pointerdown", off, true);
    };
  }, []);
}

export function Header() {
  useKeyboardMode();
  const path = usePathname().replace(/\/$/, "");
  return (
    <header className="header">
      <Link href="/" className="logo">
        <LogoMark />
        DD/UI
      </Link>
      <nav aria-label="Main">
        {links.map(([n, h]) => (
          <Link
            key={h}
            href={h}
            aria-current={
              path === h ||
              (h === "/templates" && path.startsWith("/templates"))
                ? "page"
                : undefined
            }
          >
            {n}
          </Link>
        ))}
      </nav>
      <div className="header-tools">
        <Accents />
        <ModeToggle />
      </div>
    </header>
  );
}
