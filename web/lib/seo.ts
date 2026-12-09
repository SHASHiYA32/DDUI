import type { Metadata } from "next";

/** Set NEXT_PUBLIC_SITE_URL to your real domain when you build, for example https://ddui.dev */
export const SITE = {
  name: "DD/UI",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddui-by-devdynamo.vercel.app").replace(
    /\/$/,
    "",
  ),
  description:
    "DD/UI is a free, open source React component library with soft neumorphic design, Tailwind CSS v4, light and dark modes, five color themes, page templates and animated effects. Copy the source into your project with one command.",
  keywords: [
    "React component library",
    "Tailwind CSS components",
    "neumorphic UI",
    "soft UI",
    "shadcn alternative",
    "React templates",
    "animated components",
    "AI components",
    "Next.js UI kit",
    "dark mode components",
  ],
};

export const absolute = (path = "/") =>
  `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

/** One place for titles, descriptions, canonical links and share cards. */
export function pageMeta({
  title,
  description = SITE.description,
  path = "/",
  type = "website",
  noindex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
  noindex?: boolean;
}): Metadata {
  const full = `${title} | ${SITE.name}`;
  return {
    metadataBase: new URL(SITE.url),
    title,
    description,
    keywords: SITE.keywords,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: SITE.name,
      type,
      locale: "en_US",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "DD/UI: soft, animated React components, templates and effects",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: ["/opengraph-image.png"],
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: absolute(t.path),
  })),
});
