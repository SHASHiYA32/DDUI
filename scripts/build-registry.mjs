// registry/ is the single source of truth. This copies it into the CLI and the website.
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "registry");
const index = JSON.parse(readFileSync(join(src, "registry.json"), "utf8"));
const theme = readFileSync(join(src, "theme.css"), "utf8");

const cli = join(root, "packages/cli/registry");
const pub = join(root, "web/public/r");
const ui = join(root, "web/components/ui");
const gen = join(root, "web/lib/generated");
for (const d of [cli, pub, ui, gen]) { rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); }

const sources = {};
const write = (name, data) => { for (const d of [cli, pub]) writeFileSync(join(d, `${name}.json`), JSON.stringify(data, null, 2)); };
for (const c of index.components) {
  const files = c.files.map((f) => ({ path: basename(f), type: dirname(f), content: readFileSync(join(src, f), "utf8") }));
  write(c.name, { ...c, files });
  for (const f of c.files) copyFileSync(join(src, f), join(root, "web", f.startsWith("ui/") ? "components" : "", f));
  sources[c.name] = Object.fromEntries(files.map((f) => [f.path, f.content]));
}
const listed = index.components.filter((c) => !c.hidden).map(({ name, title, group, description }) => ({ name, title, group, description }));
write("index", { components: listed });
write("theme", { css: theme });
writeFileSync(join(gen, "index.json"), JSON.stringify({ components: listed }, null, 2));
writeFileSync(join(gen, "sources.json"), JSON.stringify(sources));
copyFileSync(join(src, "theme.css"), join(root, "web/app/dd-theme.css"));
console.log(`Registry built: ${listed.length} components`);
