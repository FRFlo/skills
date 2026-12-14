#!/usr/bin/env node
// Restructuring instruction files without losing or keeping anything by accident.
//
//   node ledger.mjs [repo] [--ref HEAD]             every old line, by area, as tables to fill in
//   node ledger.mjs [repo] --progress <ledger.md>   rows still without a verdict (exit 1 if any)
//   node ledger.mjs [repo] --lost [--ref HEAD]      values and names of the old files that no
//                                                   instruction or changed Markdown file contains
//
// Read-only. "Old" is the version at --ref. A name found by --lost is a question: deleted on
// purpose (the ledger says why), or lost?
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

let [root, ref, progress, lost] = [".", "HEAD", null, false];
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
	if (argv[i] === "--ref") ref = argv[++i];
	else if (argv[i] === "--progress") progress = argv[++i];
	else if (argv[i] === "--lost") lost = true;
	else if (argv[i].startsWith("--")) { console.error(`Unknown option ${argv[i]}`); process.exit(2); }
	else root = argv[i];
}

if (progress) {
	let text;
	try { text = readFileSync(progress, "utf8"); } catch { console.error(`Cannot read ${progress}`); process.exit(2); }
	const rows = text.split("\n").filter((l) => /^\|\s*`?[^|\s`]+:\d+/.test(l)).map((l) => l.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim()));
	const missing = rows.filter((r) => !r[2] || !r[3]);
	const counts = {};
	for (const r of rows) for (const verdict of r[2].toLowerCase().match(/\b(?:keep|tighten|move|enforce|fix|delete|ask)\b/g) ?? []) counts[verdict] = (counts[verdict] ?? 0) + 1;
	console.log(`${rows.length} rows, ${missing.length} without a verdict or without "Checked in"`);
	for (const [verdict, count] of Object.entries(counts)) console.log(`- ${verdict}: ${count}`);
	for (const r of missing) console.log(`TODO ${r[0]} ${r[1].slice(0, 90)}`);
	if (missing.length) console.log(`\nNot finished: ${missing.length} lines to examine. Go on with the next group.`);
	process.exit(rows.length && !missing.length ? 0 : 1);
}

root = resolve(root);
const git = (...args) => execFileSync("git", ["-C", root, ...args], { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] });
const NAMES = new Set(["AGENTS.md", "AGENTS.override.md", "CLAUDE.md"]);
let old;
try {
	root = git("rev-parse", "--show-toplevel").trim();
	old = git("ls-tree", "-r", "-z", "--name-only", ref).split("\0").filter((f) => NAMES.has(basename(f))).map((f) => ({ file: f, text: git("show", `${ref}:${f}`) }));
} catch (error) { console.error(error.stderr?.trim() || error.message); process.exit(2); }

// One statement per sentence, so that a 200-word bullet does not get a single verdict.
function statements({ file, text }) {
	const out = [];
	let [fence, skip] = [false, false];
	text.split(/\r?\n/).forEach((raw, i) => {
		if (/<!--\s*[\w.-]+:(?:start|begin)\b/i.test(raw)) skip = true;
		const inside = skip;
		if (/<!--\s*[\w.-]+:(?:end|stop)\b/i.test(raw)) skip = false;
		if (/^\s*(?:`{3,}|~{3,})/.test(raw)) { fence = !fence; return; }
		const line = raw.trim();
		if (inside || !line || /^(?:#{1,6}\s|<!--|@\S+$|\|?[\s:|-]+$)/.test(line)) return;
		const body = fence ? [line] : line.replace(/^(?:[-*+]|\d+[.)])\s+/, "").split(/(?<=[a-zà-ÿ0-9)`»"][.;!?])\s+(?=[A-ZÀ-Ý`"«])|;\s+/);
		for (const s of body) if (s.trim()) out.push({ at: `${file}:${i + 1}`, text: s.trim() });
	});
	return out;
}

if (lost) {
	const changed = git("ls-files", "-z", "--modified", "--others", "--exclude-standard").split("\0");
	const current = git("ls-files", "-z", "--cached", "--others", "--exclude-standard").split("\0").filter((f) => NAMES.has(basename(f)));
	// Committed restructuring: the Markdown files changed since --ref count too.
	const since = git("diff", "-z", "--name-only", ref).split("\0");
	const now = [...new Set([...changed, ...current, ...since])].filter((f) => f.endsWith(".md") && existsSync(join(root, f))).map((f) => readFileSync(join(root, f), "utf8")).join("\n").replace(/\s+/g, " ");
	const seen = new Set();
	const rows = [];
	for (const doc of old) for (const { at, text } of statements(doc)) {
		const values = [...text.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
		values.push(...(text.replace(/`[^`]*`/g, " ").match(/(?<![\w.-])\d[\d.,/–-]*(?:\s?(?:%|[KMG]i?[Bo]|px|ms|s|min|h|days?|jours?|minutes?|items?|students?)(?![\w]))?/g) ?? []).map((v) => v.replace(/[.,/–-]+$/, "")));
		const gone = [...new Set(values)].filter((v) => v && !now.includes(v.replace(/\s+/g, " ")) && !seen.has(v));
		gone.forEach((v) => seen.add(v));
		if (gone.length) rows.push(`- ${at}: ${gone.map((v) => `\`${v}\``).join(", ")}\n  ${text.slice(0, 160)}${text.length > 160 ? "…" : ""}`);
	}
	console.log(rows.length ? `${seen.size} values or names are no longer in the instruction files. Each is a decision, or a loss:\n\n${rows.join("\n")}` : "Every value and name of the old files is still there.");
	console.log("\nProhibitions and orders written without a value or a name are not covered: compare them by reading.");
} else {
	const tracked = git("ls-files", "-z").split("\0").filter(Boolean);
	// Files a bullet cites, by full path or by a name that only one file has.
	const cited = (text, dir) => [...new Set([...text.matchAll(/`([^`]+)`/g)].flatMap(([, raw]) => {
		const name = raw.replace(/(?::L?\d+)+$/, "").replace(/\(\)$/, "").replace(/^\.\//, "").replace(/\/?\*+$/, "");
		if (!/[/.]/.test(name)) return [];
		for (const path of [name, join(dir, name)]) if (tracked.includes(path) || tracked.some((f) => f.startsWith(`${path}/`))) return [path];
		const matches = tracked.filter((f) => f.endsWith(`/${name}`));
		return matches.length === 1 ? matches : [];
	}))];
	// Otherwise, files that contain a code name of the bullet, when they are few.
	const defined = (text) => {
		const found = new Set();
		for (const [, name] of text.matchAll(/`([A-Za-z_$][\w$]{4,})(?:\(\))?`/g)) {
			if (!/[a-z][A-Z]|[A-Z0-9]_[A-Z0-9]/.test(name)) continue;
			let files = [];
			try { files = git("grep", "-lwF", "-e", name, ref, "--", ".", ":!*.md").trim().split("\n").map((f) => f.slice(ref.length + 1)).filter((f) => !/\.(?:test|spec)\./.test(f)); } catch { /* nowhere */ }
			const own = files.filter((f) => basename(f).startsWith(name));
			for (const f of own.length ? own : files.length <= 4 ? files : []) found.add(f);
		}
		return [...found].slice(0, 5);
	};
	const groups = new Map();
	let [total, orphans] = [0, -1];
	for (const doc of old) {
		const bullets = new Map();
		for (const { at, text } of statements(doc)) bullets.set(at, [...(bullets.get(at) ?? []), text]);
		for (const [at, texts] of bullets) {
			const text = texts.join(" ");
			const open = cited(text, dirname(doc.file));
			if (!open.length) open.push(...defined(text));
			// Same nested file, or the folder most of the cited files share.
			const folders = open.filter((f) => f.includes("/")).map((f) => f.split("/").slice(0, -1).slice(0, 4).join("/"));
			const common = folders.sort((a, b) => folders.filter((f) => f === b).length - folders.filter((f) => f === a).length)[0];
			const area = dirname(doc.file) !== "." ? dirname(doc.file) : common ?? `Root lines without a file, part ${Math.floor((orphans += 1) / 8) + 1}: find the code they talk about`;
			groups.set(area, [...(groups.get(area) ?? []), { at, text, open }]);
			total++;
		}
	}
	console.log(`# Ledger\n\n${total} lines at ${ref}, grouped by the code they cite. Finish one group before opening the next.\nVerdicts: keep, tighten, move, enforce, fix, delete, ask. Several for one line are fine: "move, fix the path".`);
	for (const [area, rows] of [...groups].sort((a, b) => b[1].length - a[1].length)) {
		console.log(`\n## ${area}\n\n| Old line | Begins with | Verdict | Checked in | Now | Files to open |\n| --- | --- | --- | --- | --- | --- |`);
		for (const { at, text, open } of rows) console.log(`| ${at} | ${(text.length > 110 ? `${text.slice(0, 110)}…` : text).replace(/(?<!\\)\|/g, "\\|")} | | | | ${open.join(", ")} |`);
	}
}
