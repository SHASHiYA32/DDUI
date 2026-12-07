// title: Floating
// description: floating makes a rounded bar with space around it. Keep sticky on so it stays at the top of the page.
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/ui/navbar";

const items = [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "Docs", href: "#docs" }];

export default function Example() {
  return (
    <div className="w-full rounded-3xl pb-24 shadow-dd-inset">
      <Navbar floating sticky={false} brand="Acme" items={items} activeHref="#features" actions={<Button variant="solid" size="sm">Get started</Button>} />
    </div>
  );
}
