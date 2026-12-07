"use client";
import Link from "next/link";
import * as React from "react";
import index from "@/lib/generated/index.json";
import { Input } from "@/components/ui/input";
import { docs } from "./demos";

export function Gallery() {
  const [query, setQuery] = React.useState("");
  const found = index.components.filter((c) =>
    `${c.title} ${c.group} ${c.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="search">
        <Input
          label="Search components"
          type="search"
          placeholder="Try “form” or “modal”"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {found.length === 0 && (
        <p>No component matches “{query}”. Try a shorter word.</p>
      )}
      <div className="gallery">
        {found.map((c) => {
          const Demo = docs[c.name].demo;
          return (
            <article
              key={c.name}
              className={
                ["data-table", "chat"].includes(c.name)
                  ? "col-span-full [&_.gallery-stage>div]:max-w-3xl"
                  : undefined
              }
            >
              <div className="gallery-stage">
                <div>
                  <Demo />
                </div>
              </div>
              <h2>
                <Link href={`/docs/components/${c.name}`}>{c.title}</Link>
              </h2>
              <p>{c.description}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
