import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import { Toaster } from "@/components/ui/toast";
import { ThemeBoot } from "@/components/site/theme-boot";

export const metadata: Metadata = {
  title: {
    default: "DD/UI: soft UI components for React",
    template: "%s | DD/UI",
  },
  description:
    "Animated, neumorphic React components with light and dark themes. Copy the source into your project.",
  
verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeBoot />
      </head>
      <body>
        <Header />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
