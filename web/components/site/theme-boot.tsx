"use client";

import { useServerInsertedHTML } from "next/navigation";

const BOOT_CODE = `(function(){var d=document.documentElement,m,a;try{m=localStorage.getItem("dd-mode");a=localStorage.getItem("dd-accent")}catch(e){}d.dataset.mode=m||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");d.dataset.accent=a||"indigo"})()`;

export function ThemeBoot() {
  useServerInsertedHTML(() => (
    <script dangerouslySetInnerHTML={{ __html: BOOT_CODE }} />
  ));

  return null;
}
