#!/usr/bin/env node
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { join, dirname, resolve, relative, isAbsolute, basename, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG = "ddui.json";
const NAME = /^[a-z0-9-]+$/;
const START = "/* ddui:start */";
const END = "/* ddui:end */";
const color = (n, s) => (process.stdout.isTTY ? `\x1b[${n}m${s}\x1b[0m` : s);

const HELP = `
${color(35, "DD/UI")}  copy soft UI React components into your project

  ddui init                 add the theme to your global CSS and create ${CONFIG}
  ddui add <name...>        add only the components you name
  ddui add --all            add every component
  ddui add <template>       add a full page template (and the components it needs)
  ddui list                 show available components and templates

Options
  --cwd <dir>               project folder (default: current folder)
  --css <file>              your global CSS file, used by init
  --dir <path>              component folder, used by init
  --registry <url>          load components from a hosted registry
  --overwrite               replace files that already exist
  -v, --version             print the version
`;

class UserError extends Error { }
const exists = (p) => access(p).then(() => true, () => false);
const read = (p) => readFile(p, "utf8").catch(() => null);
const posix = (p) => p.split(sep).join("/");

function parse(argv) {
  const opts = { cwd: process.cwd(), overwrite: false, all: false };
  const args = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--overwrite") opts.overwrite = true;
    else if (a === "--all") opts.all = true;
    else if (["--cwd", "--css", "--dir", "--registry"].includes(a)) {
      const value = argv[++i];
      if (!value || value.startsWith("-")) throw new UserError(`${a} needs a value.`);
      opts[a.slice(2)] = value;
    } else if (a === "-h" || a === "--help") opts.help = true;
    else if (a === "-v" || a === "--version") opts.version = true;
    else if (a.startsWith("-")) throw new UserError(`Unknown option ${a}. Run "ddui --help".`);
    else args.push(a);
  }
  opts.cwd = resolve(opts.cwd);
  return { command: args.shift(), args, opts };
}

async function readConfig(cwd) {
  const text = await read(join(cwd, CONFIG));
  if (text === null) return null;
  try { return JSON.parse(text); }
  catch { throw new UserError(`${CONFIG} is not valid JSON. Fix it or delete it and run "ddui init".`); }
}

/** Keeps every write inside the project folder. */
function inside(cwd, ...parts) {
  const target = resolve(cwd, ...parts);
  const rel = relative(cwd, target);
  if (rel.startsWith("..") || isAbsolute(rel)) throw new UserError(`Refusing to write outside the project: ${target}`);
  return target;
}

async function load(name, registry) {
  if (registry) {
    const url = `${registry.replace(/\/+$/, "")}/${name}.json`;
    const res = await fetch(url).catch(() => { throw new UserError(`Could not reach ${url}`); });
    if (res.status === 404) throw new UserError(`"${name}" was not found in the registry.`);
    if (!res.ok) throw new UserError(`Registry returned ${res.status} for ${url}`);
    return res.json();
  }
  const text = await read(join(pkgRoot, "registry", `${name}.json`));
  if (text === null) throw new UserError(`"${name}" is not a component. Run "ddui list".`);
  return JSON.parse(text);
}

async function findCss(cwd, wanted) {
  const candidates = wanted ? [wanted] : ["app/globals.css", "src/app/globals.css", "styles/globals.css", "src/styles/globals.css", "src/index.css", "src/style.css", "app/app.css"];
  for (const file of candidates) {
    const text = await read(inside(cwd, file));
    if (text !== null) return { file, text };
  }
  throw new UserError(wanted ? `${wanted} does not exist.` : "Could not find your global CSS file. Run: ddui init --css path/to/globals.css");
}

async function init(opts) {
  if (!(await exists(join(opts.cwd, "package.json")))) throw new UserError("No package.json here. Run this inside a React or Next.js project.");
  const found = await readConfig(opts.cwd);
  const old = found?.css ? found : null; // configs from 0.2 and earlier are replaced
  const { file, text } = await findCss(opts.cwd, opts.css ?? old?.css);
  if (!/@import\s+["']tailwindcss/.test(text))
    throw new UserError(`${file} does not import Tailwind CSS v4. DD/UI needs it, with this line in the file: @import "tailwindcss";\nSetup guide: https://tailwindcss.com/docs/installation`);

  const src = await exists(join(opts.cwd, "src"));
  const config = {
    css: file,
    componentsDir: opts.dir ?? old?.componentsDir ?? (src ? "src/components/ui" : "components/ui"),
    libDir: old?.libDir ?? (src ? "src/lib" : "lib"),
    ...((opts.registry ?? old?.registry) && { registry: opts.registry ?? old?.registry }),
  };
  inside(opts.cwd, config.componentsDir);
  inside(opts.cwd, config.libDir);

  const { css } = await load("theme", config.registry);
  const block = `${START}\n${css.trim()}\n${END}\n`;
  const from = text.indexOf(START), to = text.indexOf(END);
  if (from >= 0 && to > from) {
    if (opts.overwrite) {
      await writeFile(inside(opts.cwd, file), text.slice(0, from) + block.trimEnd() + text.slice(to + END.length));
      console.log(`${color(32, "Updated")} theme in ${file}`);
    } else console.log(`${color(33, "Kept")}    theme already in ${file}`);
  } else {
    await writeFile(inside(opts.cwd, file), `${text.trimEnd()}\n\n${block}`);
    console.log(`${color(32, "Added")}   theme to ${file}`);
  }
  await writeFile(join(opts.cwd, CONFIG), JSON.stringify(config, null, 2) + "\n");
  return config;
}

/** Points "@/lib/..." imports at wherever lib really is in this project. */
async function imports(cwd, config, target, content) {
  const tsconfig = (await read(join(cwd, "tsconfig.json"))) ?? (await read(join(cwd, "jsconfig.json"))) ?? "";
  const alias = tsconfig.match(/"@\/\*"\s*:\s*\[\s*"([^"]*)\*"/);
  const base = alias ? resolve(cwd, alias[1]) : null;
  const point = (dest) => {
    if (base) {
      const rel = relative(base, dest);
      if (!rel.startsWith("..")) return `"@/${posix(rel)}"`;
    }
    const rel = posix(relative(dirname(target), dest));
    return `"${rel.startsWith(".") ? rel : `./${rel}`}"`;
  };
  return content
    .replace(/"@\/lib\/([a-z-]+)"/g, (_, name) => point(resolve(cwd, config.libDir, name)))
    .replace(/"@\/components\/ui\/([a-z-]+)"/g, (_, name) => point(resolve(cwd, config.componentsDir, name)));
}

async function install(cwd, wanted) {
  const pkg = JSON.parse((await read(join(cwd, "package.json"))) ?? "{}");
  const have = { ...pkg.dependencies, ...pkg.devDependencies };
  const list = wanted.filter((d) => !have[d]);
  if (!list.length) return;
  if (!list.every((d) => /^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*(@[\w.^~-]+)?$/.test(d)))
    throw new UserError("The registry listed an invalid dependency name.");
  const [pm, verb] = (await exists(join(cwd, "pnpm-lock.yaml"))) ? ["pnpm", "add"]
    : (await exists(join(cwd, "yarn.lock"))) ? ["yarn", "add"]
      : (await exists(join(cwd, "bun.lock"))) || (await exists(join(cwd, "bun.lockb"))) ? ["bun", "add"]
        : ["npm", "install"];
  console.log(`Installing ${list.join(", ")}`);
  const run = spawnSync(pm, [verb, ...list], { cwd, stdio: "inherit", shell: process.platform === "win32" });
  if (run.status !== 0) throw new UserError(`Install failed. Run: ${pm} ${verb} ${list.join(" ")}`);
}

async function add(names, opts) {
  if (!names.length && !opts.all) throw new UserError('Name a component, for example "ddui add button".');
  let config = await readConfig(opts.cwd);
  if (!config?.css) config = await init({ ...opts, overwrite: false, dir: opts.dir ?? undefined });
  const registry = opts.registry ?? config.registry;
  if (opts.all) names = (await load("index", registry)).components.map((c) => c.name);

  const asked = new Set(names);
  const queue = [...names];
  const seen = new Set();
  const deps = new Set();
  while (queue.length) {
    const name = queue.shift();
    if (seen.has(name)) continue;
    seen.add(name);
    if (!NAME.test(name)) throw new UserError(`"${name}" is not a valid component name.`);
    const item = await load(name, registry);
    queue.push(...(item.registryDependencies ?? []));
    for (const d of item.dependencies ?? []) deps.add(d);
    for (const file of item.files) {
      const folder = file.type === "lib" ? config.libDir : file.type === "templates" ? join(dirname(config.componentsDir), "templates") : config.componentsDir;
      const target = inside(opts.cwd, folder, basename(file.path));
      const shown = posix(relative(opts.cwd, target));
      const current = await read(target);
      // Shared lib files are never overwritten unless you ask for them by name.
      if (current !== null && !(opts.overwrite && asked.has(name))) {
        console.log(`${color(33, "Skipped")} ${shown} (exists)`);
        if (name === "utils" && !/\bcn\b/.test(current)) console.log(color(33, `Note: ${shown} has no cn() function. Add it, or the components will not compile.`));
        continue;
      }
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, await imports(opts.cwd, config, target, file.content));
      console.log(`${color(32, "Added")}   ${shown}`);
    }
  }
  await install(opts.cwd, [...deps]);
}

async function list(opts) {
  const registry = opts.registry ?? (await readConfig(opts.cwd))?.registry;
  const { components, templates = [] } = await load("index", registry);
  for (const c of components) console.log(`${color(35, c.name.padEnd(20))}${c.description}`);
  if (templates.length) {
    console.log(`\nTemplates`);
    for (const t of templates) console.log(`${color(36, t.name.padEnd(20))}${t.description}`);
  }
}

try {
  const { command, args, opts } = parse(process.argv.slice(2));
  if (opts.version) console.log(JSON.parse(await readFile(join(pkgRoot, "package.json"), "utf8")).version);
  else if (opts.help || !command) console.log(HELP);
  else if (command === "init") { await init(opts); console.log("Next: npx ddui-cli@latest add button"); }
  else if (command === "add") await add(args, opts);
  else if (command === "list") await list(opts);
  else throw new UserError(`Unknown command "${command}". Run "ddui --help".`);
} catch (error) {
  console.error(color(31, error instanceof UserError ? error.message : error.stack));
  process.exit(1);
}
