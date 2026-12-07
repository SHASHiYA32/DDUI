// title: Mobile layout
// description: The bar follows its own width, so this narrow box shows the phone layout. Open the menu to see the links appear one by one.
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
  return (
    <div className="mx-auto w-full max-w-[380px] min-h-80 rounded-3xl shadow-dd-inset">
      <Navbar sticky={false} brand="Acme" items={items} activeHref="#pricing" actions={<Button variant="solid" size="sm">Get started</Button>} />
    </div>
  );
}
