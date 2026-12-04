#!/usr/bin/env node
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { join, dirname, resolve, relative, isAbsolute, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONFIG = "ddui.json";
const NAME = /^[a-z0-9-]+$/;
const color = (n, s) => (process.stdout.isTTY ? `\x1b[${n}m${s}\x1b[0m` : s);

const HELP = `
${color(35, "DD/UI")}  copy soft UI React components into your project

  ddui init                 create ${CONFIG}
  ddui add <name...>        add components
  ddui add --all            add every component
  ddui list                 show available components

Options
  --cwd <dir>               project folder (default: current folder)
  --dir <path>              component folder, used by init
  --registry <url>          load components from a hosted registry
  --overwrite               replace files that already exist
  -v, --version             print the version
`;

class UserError extends Error {}
const exists = (p) => access(p).then(() => true, () => false);

function parse(argv) {
  const opts = { cwd: process.cwd(), overwrite: false, all: false };
  const args = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--overwrite") opts.overwrite = true;
    else if (a === "--all") opts.all = true;
    else if (["--cwd", "--dir", "--registry"].includes(a)) {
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
  const file = join(cwd, CONFIG);
  if (!(await exists(file))) return null;
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch { throw new UserError(`${CONFIG} is not valid JSON. Fix it or delete it and run "ddui init".`); }
}

/** Keeps every write inside the project folder. */
function inside(cwd, ...parts) {
  const target = resolve(cwd, ...parts);
  const rel = relative(cwd, target);
  if (rel.startsWith("..") || isAbsolute(rel)) throw new UserError(`Refusing to write outside the project: ${target}`);
  return target;
}

async function init(opts) {
  if (!(await exists(join(opts.cwd, "package.json"))))
    throw new UserError("No package.json here. Run this inside a React or Next.js project.");
  if ((await readConfig(opts.cwd)) && !opts.overwrite) {
    console.log(`${CONFIG} already exists. Use --overwrite to replace it.`);
    return;
  }
  const dir = opts.dir ?? ((await exists(join(opts.cwd, "src"))) ? "src/components/dd" : "components/dd");
  inside(opts.cwd, dir);
  const config = { componentsDir: dir, ...(opts.registry && { registry: opts.registry }) };
  await writeFile(join(opts.cwd, CONFIG), JSON.stringify(config, null, 2) + "\n");
  console.log(`${color(32, "Created")} ${CONFIG}  (components go to ${dir})`);
  console.log(`Next: npx ddui-cli add button`);
}

async function load(name, registry) {
  if (registry) {
    const url = `${registry.replace(/\/+$/, "")}/${name}.json`;
    const res = await fetch(url).catch(() => { throw new UserError(`Could not reach ${url}`); });
    if (res.status === 404) throw new UserError(`"${name}" was not found in the registry.`);
    if (!res.ok) throw new UserError(`Registry returned ${res.status} for ${url}`);
    return res.json();
  }
  const file = join(pkgRoot, "registry", `${name}.json`);
  if (!(await exists(file))) throw new UserError(`"${name}" is not a component. Run "ddui list".`);
  return JSON.parse(await readFile(file, "utf8"));
}

function installer(cwd, files) {
  if (files.pnpm) return ["pnpm", ["add"]];
  if (files.yarn) return ["yarn", ["add"]];
  if (files.bun) return ["bun", ["add"]];
  return ["npm", ["install"]];
}

async function add(names, opts) {
  if (!names.length && !opts.all) throw new UserError('Name a component, for example "ddui add button", or use --all.');
  let config = await readConfig(opts.cwd);
  if (!config) { await init(opts); config = await readConfig(opts.cwd); }
  const registry = opts.registry ?? config.registry;
  const deps = new Set();

  if (opts.all) names = (await load("index", registry)).components.map((c) => c.name);
  const queue = [...names];
  const seen = new Set();
  while (queue.length) {
    const name = queue.shift();
    if (seen.has(name)) continue;
    seen.add(name);
    if (!NAME.test(name)) throw new UserError(`"${name}" is not a valid component name.`);
    const item = await load(name, registry);
    queue.unshift(...(item.registryDependencies ?? []));
    for (const file of item.files) {
      const target = inside(opts.cwd, config.componentsDir, basename(file.path));
      const shown = relative(opts.cwd, target);
      if ((await exists(target)) && !opts.overwrite) { console.log(`${color(33, "Skipped")} ${shown} (exists)`); continue; }
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, file.content);
      console.log(`${color(32, "Added")}   ${shown}`);
    }
    for (const d of item.dependencies ?? []) deps.add(d);
  }

  if (deps.size) {
    const list = [...deps];
    if (!list.every((d) => /^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*(@[\w.^~-]+)?$/.test(d)))
      throw new UserError("The registry listed an invalid dependency name.");
    const [pm, base] = installer(opts.cwd, {
      pnpm: await exists(join(opts.cwd, "pnpm-lock.yaml")),
      yarn: await exists(join(opts.cwd, "yarn.lock")),
      bun: (await exists(join(opts.cwd, "bun.lock"))) || (await exists(join(opts.cwd, "bun.lockb"))),
    });
    const run = spawnSync(pm, [...base, ...list], { cwd: opts.cwd, stdio: "inherit", shell: process.platform === "win32" });
    if (run.status !== 0) throw new UserError(`Install failed. Run: ${pm} ${base[0]} ${list.join(" ")}`);
  }
}

async function list(opts) {
  const registry = opts.registry ?? (await readConfig(opts.cwd))?.registry;
  const { components } = await load("index", registry);
  for (const c of components) console.log(`${color(35, c.name.padEnd(16))}${c.description}`);
}

try {
  const { command, args, opts } = parse(process.argv.slice(2));
  if (opts.version) console.log(JSON.parse(await readFile(join(pkgRoot, "package.json"), "utf8")).version);
  else if (opts.help || !command) console.log(HELP);
  else if (command === "init") await init(opts);
  else if (command === "add") await add(args, opts);
  else if (command === "list") await list(opts);
  else throw new UserError(`Unknown command "${command}". Run "ddui --help".`);
} catch (error) {
  console.error(color(31, error instanceof UserError ? error.message : error.stack));
  process.exit(1);
}
