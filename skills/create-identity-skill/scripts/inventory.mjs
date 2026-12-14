#!/usr/bin/env node
// Read-only inventory of the visual values a codebase really uses.
//
//   node inventory.mjs [root] [--top 12] [--exclude path/prefix]... [--json]
//
// Text matching, not parsing: it finds where to look and what contradicts what. Open the
// files before writing a rule. Values built at runtime and images are invisible to it.
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const argv = process.argv.slice(2);
const excludes = [];
let [root, top, json] = [".", 12, false];
for (let i = 0; i < argv.length; i++) {
	if (argv[i] === "--json") json = true;
	else if (argv[i] === "--top") top = Number(argv[++i]);
	else if (argv[i] === "--exclude") excludes.push(argv[++i] ?? "");
	else if (argv[i].startsWith("--")) { console.error(`Unknown option ${argv[i]}`); process.exit(2); }
	else root = argv[i];
}
if (!Number.isInteger(top) || top < 1) { console.error("--top expects a positive integer"); process.exit(2); }
root = resolve(root);
// ./src/lib, src/lib/ and /abs/repo/src/lib all mean the same prefix.
const prefixes = excludes.map((path) => relative(root, resolve(root, path))).filter(Boolean);

const EXTENSIONS = new Set(".css .scss .sass .less .pcss .html .svelte .vue .astro .jsx .tsx .js .ts .mjs .mdx .swift .kt .dart .xml .svg .json .webmanifest".split(" "));
const STYLES = new Set([".css", ".scss", ".sass", ".less", ".pcss"]);
const MARKUP = new Set([".html", ".svelte", ".vue", ".astro", ".jsx", ".tsx", ".mdx"]);
const SKIP = /(?:^|\/)(?:node_modules|dist|build|coverage|vendor|\.[^/]+)\/|\.min\.|package-lock|bun\.lock|pnpm-lock|\.(?:test|spec|stories)\.|\.d\.ts$/;

let files;
try {
	files = execFileSync("git", ["-C", root, "ls-files", "-z", "--cached", "--others", "--exclude-standard"], { encoding: "utf8", maxBuffer: 1 << 28 }).split("\0");
} catch {
	console.error(`${root} is not a readable Git repository.`);
	process.exit(2);
}
files = [...new Set(files)].filter((f) => f && EXTENSIONS.has(extname(f)) && !SKIP.test(f) && !prefixes.some((prefix) => f === prefix || f.startsWith(`${prefix}/`)));

const skippedLines = [];

// Custom properties with the selector or at-rule around them. Returns the ranges of their values.
function readTokens(source, isStyle, file, starts) {
	const ranges = [];
	const stack = [];
	let [last, row] = [0, 0];
	const pattern = isStyle ? /[{};]|(?<![\w-])(--[\w-]+)\s*:\s*([^;{}]+)/g : /[{};]|(?<![\w-])(--[\w-]+)\s*["']?\s*:\s*([^;{}\n"']+)/g;
	for (const match of source.matchAll(pattern)) {
		if (match[0] === "{") stack.push(source.slice(last, match.index).trim().replace(/\s+/g, " ").slice(-60));
		else if (match[0] === "}") stack.pop();
		else if (match[1]) {
			const from = match.index + match[0].length - match[2].length;
			const value = match[2].trim().replace(/\s+/g, " ").slice(0, 90);
			ranges.push([from, match.index + match[0].length]);
			while (row + 1 < starts.length && starts[row + 1] <= match.index) row++;
			const where = `${file}:${row + 1}`;
			if (!tokens.has(match[1])) tokens.set(match[1], []);
			tokens.get(match[1]).push({ value, context: isStyle ? stack.filter(Boolean).join(" > ").slice(-70) : "", where });
			// shadcn v3: `--background: 0 0% 100%`, read through hsl(var(--background)).
			if (/^-?[\d.]+(?:deg)? [\d.]+% [\d.]+%$/.test(value)) add("Colours defined as tokens", `hsl(${value})`, where);
		}
		last = match.index + match[0].length;
	}
	return ranges;
}

const buckets = {};
const add = (bucket, value, where) => {
	const entry = ((buckets[bucket] ??= new Map()).get(value) ?? { count: 0, files: new Set(), first: where });
	entry.count++;
	entry.files.add(where.replace(/:\d+$/, ""));
	buckets[bucket].set(value, entry);
};
const tokens = new Map();
const themes = new Set();
const THEME = /(?:^|\/)(?:(?:[\w-]+[.-])?(?:themes?|(?:design-?)?tokens|colou?rs|palette)|tailwind\.config)\.\w+$/i;

const COLOR = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab)\([^()$@]*\d[^()$@]*\)/gi;
const HUES = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const PALETTE = new RegExp(`(?<![\\w-])(?:bg|text|border|ring|fill|stroke|from|via|to|outline|divide|shadow|decoration)-(?:(?:${HUES})-\\d{2,3}|white|black)(?:/\\d+)?(?![\\w-])`, "g");
const ARBITRARY = /(?<![\w-])-?[a-z][a-z-]*-\[[^\]\s"'`]+\](?!\S*:)/g;
const ICONS = /(?:from|import|require\()\s*["']((?:@lucide|lucide|@phosphor-icons|phosphor|@tabler\/icons|@heroicons|heroicons|react-icons|@iconify|@fortawesome|@radix-ui\/react-icons|astro-icon|unplugin-icons|@mui\/icons-material|@expo\/vector-icons|expo-symbols)[^"'/]*(?:\/[^"'/]+)?)/g;
const EMOJI = /(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F)(?:\uFE0F|\p{Emoji_Modifier}|\u200D\p{Extended_Pictographic})*/gu;
const FAMILIES = [
	["Font sizes", /(?:font-size|fontSize)\s*:\s*["']?([\d.]+(?:px|rem|em|pt|%)?)/g],
	["Font sizes", /(?<![\w-])(text-(?:xs|sm|base|lg|xl|[2-9]xl))(?![\w-])/g],
	["Font families", /(?:font-family|fontFamily|codeFontFamily|--font-(?:sans|serif|mono|display|body|heading)[\w-]*)\s*:\s*([^;}\n]{2,70})/g],
	["Font families", /fonts\.(?:googleapis|bunny)\.(?:com|net)\/css2?\?family=([^"'&)\s]+)/g],
	["Font weights", /(?:font-weight|fontWeight)\s*:\s*["']?(\w+)/g],
	["Font weights", /(?<![\w-])(font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black))(?![\w-])/g],
	["Radii", /(?:border-radius|borderRadius)\s*:\s*["']?([^;,}\n"']{1,40})/g],
	["Radii", /(?<![\w-])(rounded(?:-(?:none|xs|sm|md|lg|xl|[2-4]xl|full))?)(?![\w-])/g],
	["Shadows", /(?:box-shadow|boxShadow)\s*:\s*([^;}\n]{3,80})/g],
	["Shadows", /(?<![\w-])(shadow-(?:2xs|xs|sm|md|lg|xl|2xl|inner))(?![\w-])/g],
	["Durations", /(?<![\w-])(duration-\d+)(?![\w-])/g],
	["Durations", /\bduration\s*:\s*([\d.]+)/g],
	["Easings", /(cubic-bezier\([^)]*\)|(?<![\w.])linear\([\d\s.,%-]+\))/g],
	["Easings", /(?<![\w-])(ease-(?:in-out|in|out|linear))(?![\w-])/g],
	["Breakpoints", /@media[^{]*?((?:min|max)-width\s*:\s*[\d.]+\w+|width\s*[<>]=?\s*[\d.]+\w+)/g],
	["Breakpoints", /(?<![\w-])((?:max-)?(?:sm|md|lg|xl|2xl):)(?=[\w\[-])/g],
	["Z-index", /z-index\s*:\s*(-?\d+)/g],
];

for (const file of files) {
	const path = join(root, file);
	let source;
	try {
		if (statSync(path).size > 1_000_000) continue;
		source = readFileSync(path, "utf8");
	} catch { continue; }
	const ext = extname(file);
	const isStyle = STYLES.has(ext);
	const isData = [".json", ".webmanifest", ".xml", ".svg"].includes(ext);
	// Theme objects in JS, Swift, Kotlin, JSON… are token sources too.
	const isTheme = !MARKUP.has(ext) && THEME.test(file);
	if (isTheme) themes.add(file);
	// Blank the comments, keep the line numbers.
	if (isStyle) source = source.replace(/\/\*[\s\S]*?\*\//g, (text) => text.replace(/[^\n]/g, " "));
	const lines = source.split("\n");
	const starts = [];
	let offset = 0;
	for (const line of lines) { starts.push(offset); offset += line.length + 1; }
	const definitions = source.includes("--") ? readTokens(source, isStyle, file, starts) : [];
	lines.forEach((line, index) => {
		if (line.length > 5000 && !isStyle) { skippedLines.push(`${file}:${index + 1}`); return; }
		const where = `${file}:${index + 1}`;
		for (const match of line.matchAll(COLOR)) {
			let color = match[0].toLowerCase().replace(/\s+/g, " ");
			const [before, after] = [line.slice(0, match.index), line.slice(match.index + color.length)];
			// #123 in prose, an anchor, a fragment or an id selector is not a colour.
			if (/^#\d{3,4}$/.test(color) && !isStyle && !isTheme) continue;
			if (color[0] === "#" && (/(?:href|url)\s*[=(]\s*["']?$/.test(before) || (isStyle && !before.includes(":") && /^[^;}]*\{/.test(after)))) continue;
			// Android writes #AARRGGBB, CSS #RRGGBBAA.
			if (ext === ".xml" && /^#[0-9a-f]{8}$/.test(color)) color = `#${color.slice(3)}${color.slice(1, 3)}`;
			const at = starts[index] + match.index;
			const isDefinition = isTheme || definitions.some(([from, to]) => at >= from && at < to);
			add(isDefinition ? "Colours defined as tokens" : "Raw colours outside tokens", color, where);
		}
		if (ext === ".kt" || ext === ".dart") for (const [, a, rgb] of line.matchAll(/\b0x([0-9a-f]{2})([0-9a-f]{6})\b/gi)) add(isTheme ? "Colours defined as tokens" : "Raw colours outside tokens", `#${rgb}${/^ff$/i.test(a) ? "" : a}`.toLowerCase(), where);
		if (isData) return;
		for (const [value] of line.matchAll(PALETTE)) add("Framework palette classes", value, where);
		for (const [value] of line.matchAll(ARBITRARY)) add("Arbitrary utility values", value, where);
		for (const [, value] of line.matchAll(ICONS)) add("Icon libraries", value, where);
		if (MARKUP.has(ext)) for (const [value] of line.matchAll(EMOJI)) add("Emoji in markup files", value, where);
		for (const [bucket, pattern] of FAMILIES) for (const [, value] of line.matchAll(pattern)) add(bucket, value.trim().replace(/,$/, ""), where);
		if (/transition|animation|--(?:motion|duration)/.test(line)) for (const [value] of line.matchAll(/(?<![\w.-])[\d.]+m?s\b/g)) add("Durations", value.replace(/^\./, "0."), where);
	});
}

const ranked = (map) => [...map].sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]));
if (json) {
	console.log(JSON.stringify({
		root,
		files: files.length,
		tokens: Object.fromEntries(tokens),
		values: Object.fromEntries(Object.entries(buckets).map(([name, map]) => [name, ranked(map).map(([value, e]) => ({ value, count: e.count, files: [...e.files], first: e.first }))])),
	}, null, 2));
} else {
	const cell = (text) => `\`${text.replaceAll("|", "\\|")}\``;
	console.log(`# Visual inventory\n\n${files.length} files read, ${tokens.size} CSS custom properties. Counts are text matches: open the files before concluding.\n`);
	const order = ["Colours defined as tokens", "Raw colours outside tokens", "Framework palette classes", "Arbitrary utility values", "Font families", "Font sizes", "Font weights", "Radii", "Shadows", "Durations", "Easings", "Breakpoints", "Z-index", "Icon libraries", "Emoji in markup files"];
	for (const name of order) {
		const map = buckets[name];
		if (!map) { console.log(`## ${name}\n\nNone found.\n`); continue; }
		const rows = ranked(map);
		const uses = rows.reduce((sum, [, e]) => sum + e.count, 0);
		console.log(`## ${name}\n\n${rows.length} distinct, ${uses} uses.\n\n| Value | Uses | Files | First seen |\n| --- | --- | --- | --- |`);
		for (const [value, e] of rows.slice(0, top)) console.log(`| ${cell(value)} | ${e.count} | ${e.files.size} | ${e.first} |`);
		if (rows.length > top) console.log(`\n…and ${rows.length - top} more (--top ${rows.length}).`);
		console.log();
	}
	const files_ = new Map();
	const varying = [...tokens].filter(([, defs]) => new Set(defs.map((d) => d.value)).size > 1);
	console.log(`## Tokens with several values\n\n${varying.length} of ${tokens.size}: themes, or contradictions. Every token and value: --json.\n`);
	for (const [name, defs] of varying.slice(0, top)) console.log(`- \`${name}\`: ${[...new Map(defs.map((d) => [d.value, d])).values()].slice(0, 4).map((d) => `\`${d.value}\` (${d.context || "top level"}, ${d.where})`).join(" · ")}`);
	console.log();
	if (skippedLines.length) console.log(`**Not read**, lines over 5000 characters: ${skippedLines.slice(0, 5).join(", ")}${skippedLines.length > 5 ? "…" : ""}\n`);
	for (const defs of tokens.values()) for (const { where } of defs) { const f = where.replace(/:\d+$/, ""); files_.set(f, (files_.get(f) ?? 0) + 1); }
	console.log(`## Token sources\n`);
	if (!files_.size) console.log("No CSS custom property found.");
	for (const [file, count] of [...files_].sort((a, b) => b[1] - a[1]).slice(0, top)) console.log(`- ${file}: ${count} definitions`);
	for (const file of themes) if (!files_.has(file)) console.log(`- ${file}: named like a theme file, its colours are counted as tokens`);
}
