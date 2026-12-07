import { Sidebar } from "@/components/site/sidebar";
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="docs">
      <Sidebar />
      <main className="prose">{children}</main>
    </div>
  );
}
