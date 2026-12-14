#!/usr/bin/env node
// Files that change together although nothing in the tree says so: candidates for a
// "when you change A, update B" line in AGENTS.md.
//
//   node cochange.mjs [repo] [--commits 1000] [--min 5] [--max-files 25] [--top 20]
//
// Confidence = share of the commits touching the rarer file that also touch the other.
// A pair is a question, not a rule: read both files to find the reason.
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";

const options = { commits: 1000, min: 5, "max-files": 25, top: 20 };
let repo = ".";
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
	const name = argv[i].replace(/^--/, "");
	if (!argv[i].startsWith("--")) { repo = argv[i]; continue; }
	const value = Number(argv[++i]);
	if (!(name in options) || !Number.isInteger(value) || value < 1) { console.error(`Invalid option --${name}`); process.exit(2); }
	options[name] = value;
}

const NOISE = /(?:^|\/)(?:package-lock\.json|[^/]*\.lockb?|pnpm-lock\.yaml|go\.sum|CHANGELOG[^/]*)$/;
const git = (...args) => execFileSync("git", ["-C", resolve(repo), ...args], { encoding: "utf8", maxBuffer: 1 << 29, stdio: ["ignore", "pipe", "pipe"] });
let log, tracked;
try {
	tracked = new Set(git("ls-files", "-z").split("\0").filter(Boolean));
	log = git("log", `-n${options.commits}`, "--no-merges", "--name-status", "-M", "--relative", "-z", "--format=%x01", "--", ".");
} catch (error) { console.error(error.stderr || error.message); process.exit(2); }

// Newest first: an old name leads to the name the file has today.
const renamed = new Map();
function readBlock(block) {
	const fields = block.split("\0").map((f) => f.trim()).filter(Boolean);
	const files = new Set();
	for (let i = 0; i < fields.length; ) {
		const status = fields[i++];
		const old = fields[i++];
		const path = /^[RC]/.test(status) ? fields[i++] : old;
		const today = renamed.get(path) ?? path;
		if (status[0] === "R") renamed.set(old, today);
		if (tracked.has(today) && !NOISE.test(today)) files.add(today);
	}
	return [...files].sort();
}

const seen = new Map();
const pairs = new Map();
let [used, skipped] = [0, 0];
for (const block of log.split("\x01").slice(1)) {
	const files = readBlock(block);
	// Sweeping commits (formatting, imports, squashed epics) couple everything with everything.
	if (files.length > options["max-files"]) { skipped++; continue; }
	if (!files.length) continue;
	used++;
	for (const file of files) seen.set(file, (seen.get(file) ?? 0) + 1);
	for (let i = 0; i < files.length; i++) for (let j = i + 1; j < files.length; j++) {
		// Same folder is already visible to anyone who opens the file.
		if (dirname(files[i]) === dirname(files[j])) continue;
		const key = `${files[i]}\0${files[j]}`;
		pairs.set(key, (pairs.get(key) ?? 0) + 1);
	}
}
const rows = [...pairs]
	.filter(([, count]) => count >= options.min)
	.map(([key, count]) => { const [a, b] = key.split("\0"); return { a, b, count, confidence: count / Math.min(seen.get(a), seen.get(b)) }; })
	.filter((row) => row.confidence >= 0.5)
	.sort((x, y) => y.confidence * Math.log(y.count + 1) - x.confidence * Math.log(x.count + 1));

console.log(`# Files that change together\n\n${used} commits read, ${skipped} skipped (more than ${options["max-files"]} files).\n`);
if (!rows.length) console.log("No pair reaches the threshold. Squash merges or a short history hide couplings: lower --min or raise --max-files.");
else {
	console.log("| Together | Confidence | File | File |\n| --- | --- | --- | --- |");
	for (const row of rows.slice(0, options.top)) console.log(`| ${row.count} | ${Math.round(row.confidence * 100)}% | ${row.a} | ${row.b} |`);
}
