"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Accents, ModeToggle } from "./theme";

const links = [["Docs", "/docs"], ["Components", "/docs/components"], ["Theming", "/docs/theming"]];

export function Header() {
  const path = usePathname().replace(/\/$/, "");
  return (
    <header className="header">
      <Link href="/" className="logo"><span aria-hidden="true">/</span>DD/UI</Link>
      <nav aria-label="Main">{links.map(([n, h]) => <Link key={h} href={h} aria-current={path === h ? "page" : undefined}>{n}</Link>)}</nav>
      <div className="header-tools"><Accents /><ModeToggle /></div>
    </header>
  );
}
