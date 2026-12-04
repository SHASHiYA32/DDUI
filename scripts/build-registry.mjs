// registry/ is the single source of truth. This copies it into the CLI and the website.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, copyFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "registry");
const index = JSON.parse(readFileSync(join(src, "registry.json"), "utf8"));

const cli = join(root, "packages/cli/registry");
const pub = join(root, "web/public/r");
const comps = join(root, "web/components/dd");
const gen = join(root, "web/lib/generated");
for (const d of [cli, pub, comps, gen]) { rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); }

const sources = {};
for (const c of index.components) {
  const files = c.files.map((f) => ({ path: basename(f), content: readFileSync(join(src, f), "utf8") }));
  const item = JSON.stringify({ ...c, files }, null, 2);
  writeFileSync(join(cli, `${c.name}.json`), item);
  writeFileSync(join(pub, `${c.name}.json`), item);
  for (const f of c.files) copyFileSync(join(src, f), join(comps, basename(f)));
  sources[c.name] = Object.fromEntries(files.map((f) => [f.path, f.content]));
}
const listed = index.components.filter((c) => !c.hidden).map(({ name, title, group, description }) => ({ name, title, group, description }));
const list = JSON.stringify({ components: listed }, null, 2);
writeFileSync(join(gen, "index.json"), list);
writeFileSync(join(cli, "index.json"), list);
writeFileSync(join(pub, "index.json"), list);
writeFileSync(join(gen, "sources.json"), JSON.stringify(sources));
console.log(`Registry built: ${index.components.length} component(s)`);
