import type { MetadataRoute } from "next";
import index from "@/lib/generated/index.json";
import templates from "@/lib/generated/templates.json";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" = "monthly",
  ) => ({ url: absolute(path), lastModified: now, changeFrequency, priority });
  return [
    page("/", 1, "weekly"),
    page("/templates", 0.9, "weekly"),
    page("/docs", 0.8),
    page("/docs/installation", 0.8),
    page("/docs/components", 0.8, "weekly"),
    page("/docs/theming", 0.7),
    page("/docs/cli", 0.7),
    page("/docs/new-component", 0.4),
    page("/docs/feedback", 0.3),
    ...templates.map((t) => page(`/templates/${t.name}`, 0.7)),
    ...index.components.map((c) => page(`/docs/components/${c.name}`, 0.6)),
  ];
}
