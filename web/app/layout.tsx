import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "@/components/dd/dd-theme.css";
import "./globals.css";
import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import { Toaster } from "@/components/dd/toast";

export const metadata: Metadata = {
  title: { default: "DD/UI: soft UI components for React", template: "%s | DD/UI" },
  description: "Animated, neumorphic React components with light and dark themes. Copy the source into your project.",
};

// Runs before paint so a saved theme never flashes.
const boot = `(function(){var d=document.documentElement,m,a;try{m=localStorage.getItem("dd-mode");a=localStorage.getItem("dd-accent")}catch(e){}d.dataset.mode=m||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");d.dataset.accent=a||"indigo"})()`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body><Header />{children}<Toaster /></body>
    </html>
  );
}
