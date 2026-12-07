// title: Basic
// description: The highlight slides to the link you hover, then back to the current page. Products opens a menu.
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/ui/navbar";

const items = [
  { label: "Home", href: "#home" },
  { label: "Products", children: [
    { label: "Analytics", href: "#analytics", description: "See how people use your product." },
    { label: "Automations", href: "#automations", description: "Let routine work run itself." },
    { label: "Reports", href: "#reports", description: "Share a clear summary in one click." },
  ] },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export default function Example() {
  const [active, setActive] = React.useState("#home");
  return (
    <div className="w-full rounded-3xl shadow-dd-inset">
      <Navbar sticky={false} brand="Acme" items={items} activeHref={active} onNavigate={setActive} actions={<><Button variant="ghost" size="sm">Sign in</Button><Button variant="solid" size="sm">Get started</Button></>} />
      <div className="grid h-44 place-items-center text-sm text-dd-muted">Page content</div>
    </div>
  );
}
