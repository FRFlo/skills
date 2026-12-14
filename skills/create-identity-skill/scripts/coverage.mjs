#!/usr/bin/env node
// The screens and shared components to open before judging an interface, most used first,
// as reading batches to tick. Read-only.
//
//   node coverage.mjs [root] [--exclude path/prefix]... [--min-uses 2]
//   node coverage.mjs --progress <coverage.md>      what is still to be read (exit 1 if any)
//
// Uses = files that import the component (or name it, in Swift, Kotlin and Dart). Text
// matching: dynamic imports and global registration are invisible. Screens are found by
// framework convention: check the list against the navigation.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { basename, dirname, extname, join, posix, relative, resolve } from "node:path";

let [root, minUses] = [".", 2];
const excludes = [];
const argv = process.argv.slice(2);
if (argv[0] === "--progress") {
	let text;
	try { text = readFileSync(argv[1], "utf8"); } catch { console.error(`Cannot read ${argv[1]}`); process.exit(2); }
	const rows = text.split("\n").filter((l) => /^\s*- [☐☑]/u.test(l));
	const todo = rows.filter((l) => l.includes("- ☐"));
	const silent = rows.filter((l) => l.includes("- ☑") && !l.slice(l.indexOf("): ") + 3).trim());
	console.log(`${rows.length - todo.length} of ${rows.length} read${silent.length ? `, ${silent.length} ticked without a word` : ""}`);
	for (const l of [...todo, ...silent].slice(0, 12)) console.log(l.trim());
	if (todo.length + silent.length > 12) console.log(`… and ${todo.length + silent.length - 12} more. Go on with the next batch.`);
	process.exit(rows.length && !todo.length && !silent.length ? 0 : 1);
}
for (let i = 0; i < argv.length; i++) {
	if (argv[i] === "--exclude") excludes.push(argv[++i] ?? "");
	else if (argv[i] === "--min-uses") minUses = Number(argv[++i]);
	else if (argv[i].startsWith("--")) { console.error(`Unknown option ${argv[i]}`); process.exit(2); }
	else root = argv[i];
}
if (!Number.isInteger(minUses) || minUses < 0) { console.error("--min-uses expects a whole number"); process.exit(2); }
root = resolve(root);
const prefixes = excludes.map((path) => relative(root, resolve(root, path))).filter(Boolean);

let files;
try {
	files = execFileSync("git", ["-C", root, "ls-files", "-z", "--cached", "--others", "--exclude-standard"], { encoding: "utf8", maxBuffer: 1 << 28 }).split("\0");
} catch { console.error(`${root} is not a readable Git repository.`); process.exit(2); }

const UI = /\.(?:svelte|vue|astro|jsx|tsx|swift|kt|dart)$/;
const CODE = /\.(?:svelte|vue|astro|[cm]?[jt]sx?|mdx|swift|kt|dart)$/;
const SKIP = /(?:^|\/)(?:node_modules|dist|build|vendor|\.[^/]+)\/|\.(?:test|spec)\.|\.d\.ts$/;
const DEMO = /(?:^|\/)(?:dev|demo|demos|examples?|playground|storybook|stories|showcase|design-system)\/|\.stories\./i;
// Screens few people open go last.
const RARE = /(?:^|[\/(])(?:admin|legal|cookies|mentions-legales|impressum|terms|privacy|politique-[\w-]+|confidentialite)[\/).]/i;
const SCREEN = [
	/(?:^|\/)\+(?:page|layout|error)(?:@[\w()-]*)?\.svelte$/,
	/(?:^|\/)app\/(?:.*\/)?(?:page|layout|error|not-found|loading)\.[jt]sx$/,
	/(?:^|\/)(?:src\/)?pages\/.*\.(?:vue|astro|[jt]sx)$/,
	/(?:Screen|Page|View)\.(?:swift|kt|dart|[jt]sx|vue)$/,
];
const expo = files.filter((f) => /(?:^|\/)app\/(?:.*\/)?_layout\.[jt]sx$/.test(f)).map((f) => f.slice(0, f.lastIndexOf("app/") + 4));
const isScreen = (f) => SCREEN.some((p) => p.test(f)) || (/\.[jt]sx$/.test(f) && expo.some((dir) => f.startsWith(dir)));

files = [...new Set(files)].filter((f) => f && CODE.test(f) && !SKIP.test(f) && !prefixes.some((p) => f === p || f.startsWith(`${p}/`)));
const known = new Set(files);
const strip = (f) => f.replace(/(?:\/index)?\.[\w]+$/, "");
const sources = new Map();
for (const file of files) try { sources.set(file, readFileSync(join(root, file), "utf8")); } catch { /* deleted, not committed */ }

// ui/button/ (button.svelte, button-group.svelte, index.ts) is one component.
// layout/ (TopBar, Footer, index.ts) is a barrel: several components, matched by name.
const barrels = new Map();
const pascal = (f) => basename(f, extname(f)).replace(/(?:^|[-_.])(\w)/g, (_, c) => c.toUpperCase());
for (const file of files) if (/^index\.[jt]sx?$/.test(basename(file))) {
	const dir = dirname(file);
	const members = files.filter((f) => dirname(f) === dir && UI.test(f) && f !== file);
	const name = basename(dir).toLowerCase();
	barrels.set(dir, { members, single: /(?:^|\/)ui\//.test(dir) || members.some((f) => basename(f, extname(f)).toLowerCase() === name) || members.every((f) => basename(f).toLowerCase().startsWith(name)) });
}
const unitOf = (f) => (barrels.get(dirname(f))?.single ? `${dirname(f)}/` : f);
const units = new Map();
for (const file of files) if (UI.test(file) && !isScreen(file)) units.set(unitOf(file), { users: new Set(), demo: new Set() });

// Index the units by the last two segments of every path that can import them.
const index = new Map();
for (const file of files) {
	const unit = unitOf(file);
	if (!units.has(unit)) continue;
	const paths = new Set([strip(file), file, unit.replace(/\/$/, "")]);
	if (!barrels.get(dirname(file))?.single && barrels.has(dirname(file))) paths.add(dirname(file));
	for (const path of paths) { const key = path.split("/").slice(-2).join("/"); index.set(key, (index.get(key) ?? new Set()).add(unit)); }
}
for (const [file, source] of sources) {
	const note = (unit) => { if (unitOf(file) !== unit) units.get(unit)[DEMO.test(file) ? "demo" : "users"].add(file); };
	if (/\.(?:swift|kt|dart)$/.test(file)) {
		const names = new Set(source.match(/\b[A-Z]\w+/g));
		for (const unit of units.keys()) if (extname(unit) === extname(file) && names.has(pascal(unit))) note(unit);
		continue;
	}
	for (const [, spec] of source.matchAll(/(?:\bfrom|\bimport|\bimport\(|\brequire\()\s*["']([^"']+)["']/g)) {
		const path = spec.startsWith(".") ? posix.join(dirname(file), spec) : spec;
		const clean = path.replace(/\/index(?:\.\w+)?$/, "").replace(/\.js$/, "");
		for (const unit of index.get(clean.split("/").slice(-2).join("/")) ?? []) if (barrels.get(dirname(unit))?.members.includes(unit) && basename(clean) === basename(dirname(unit))) { if (new RegExp(`\\b${pascal(unit)}\\b`).test(source)) note(unit); } else if (!spec.startsWith(".") || unit.replace(/\/$/, "").startsWith(clean) || clean.startsWith(unit) || strip(unit) === strip(clean)) note(unit);
	}
}

const lines = (f) => sources.get(f)?.split("\n").length ?? 0;
const screens = files.filter((f) => isScreen(f) && UI.test(f)).sort((a, b) => Number(RARE.test(a)) - Number(RARE.test(b)) || lines(b) - lines(a));
const ranked = [...units].map(([unit, { users, demo }]) => ({ unit, uses: users.size, demo: demo.size })).sort((a, b) => b.uses - a.uses || a.unit.localeCompare(b.unit));
const shared = ranked.filter((r) => r.uses >= minUses);
const single = ranked.filter((r) => r.uses < minUses && r.uses > 0);
const unused = ranked.filter((r) => r.uses === 0);

// Reading batches of about LIMIT lines. A screen comes with the components only it uses.
const LIMIT = 1200;
const size = (unit) => (unit.endsWith("/") ? files.filter((f) => f.startsWith(unit) && UI.test(f)).reduce((sum, f) => sum + lines(f), 0) : lines(unit));
const taken = new Set();
function own(file) {
	const out = [];
	for (const r of single) if (!taken.has(r.unit) && units.get(r.unit).users.has(file)) { taken.add(r.unit); out.push(r.unit, ...own(r.unit)); }
	return out;
}
function batches(items) {
	const out = [];
	let [current, total] = [[], 0];
	for (const { head, parts } of items) {
		const weight = parts.reduce((sum, p) => sum + size(p.unit), 0);
		if (current.length && total + weight > LIMIT) { out.push(current); [current, total] = [[], 0]; }
		current.push({ head, parts });
		total += weight;
	}
	if (current.length) out.push(current);
	return out;
}
const row = ({ unit, label, uses }, indent = "") => `${indent}- ☐ ${unit} (${[uses && `${uses} uses`, `${size(unit)} lines`, label].filter(Boolean).join(", ")}): `;
const product = screens.filter((f) => !DEMO.test(f));
const screenItems = product.map((f) => ({ parts: [{ unit: f }, ...own(f).map((unit) => ({ unit, label: "only here" }))] }));
const sharedItems = shared.map((r) => ({ parts: [r, ...own(r.unit).map((unit) => ({ unit, label: "only here" }))] }));
const rest = single.filter((r) => !taken.has(r.unit));
const all = [["Screens", batches(screenItems)], ["Shared components, most used first", batches([...sharedItems, ...rest.map((r) => ({ parts: [r] }))])]];
const count = all.reduce((sum, [, list]) => sum + list.length, 0);
console.log(`# Coverage\n\n${product.length} screens and layouts, ${shared.length} components used at least ${minUses} times, in ${count} reading batches.\nOpen the files of a batch, replace ☐ by ☑ and write what you found after the colon (or "nothing to report"), then take the next.`);
let n = 0;
for (const [title, list] of all) {
	console.log(`\n## ${title}`);
	for (const batch of list) {
		console.log(`\n### Batch ${++n} of ${count}\n`);
		for (const { parts } of batch) console.log(parts.map((p, k) => row(p, k ? "  " : "")).join("\n"));
	}
}
const demos = screens.filter((f) => DEMO.test(f));
if (unused.length || demos.length) console.log(`\n## No use found, or demo only: check before documenting them\n\n${[...demos, ...unused.map((r) => r.unit)].join(", ")}`);
