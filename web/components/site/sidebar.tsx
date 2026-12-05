"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import index from "@/lib/generated/index.json";

export const groups = [...new Set(index.components.map((c) => c.group))];

export function Sidebar() {
  const path = usePathname().replace(/\/$/, "");
  const link = (name: string, href: string) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
    >
      {name}
    </Link>
  );
  return (
    <nav className="sidebar" aria-label="Documentation">
      <div>
        <h2>Start here</h2>
        {link("Introduction", "/docs")}
        {link("Installation", "/docs/installation")}
        {link("Theming", "/docs/theming")}
        {link("CLI", "/docs/cli")}
        {link("All components", "/docs/components")}
      </div>
      {groups.map((g) => (
        <div key={g}>
          <h2>{g}</h2>
          {index.components
            .filter((c) => c.group === g)
            .map((c) => link(c.title, `/docs/components/${c.name}`))}
        </div>
      ))}
      <div>
        <h2>Help</h2>
        {link("Feedback and bugs", "/docs/feedback")}
      </div>
      {/* <div>
        <h2>Maintain</h2>
        {link("Add a component", "/docs/new-component")}
      </div> */}
    </nav>
  );
}
