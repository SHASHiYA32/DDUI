import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DD/UI: soft UI components for React",
    short_name: "DD/UI",
    description: "Soft, animated React components, templates and effects.",
    start_url: "/",
    display: "standalone",
    background_color: "#e8ecf6",
    theme_color: "#5b4ee8",
    icons: [
      {
        src: "/brand/ddui-mark-1024.png",
        sizes: "1024x1024",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
