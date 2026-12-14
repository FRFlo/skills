#!/usr/bin/env node
// Check the AGENTS.md / CLAUDE.md files of a repository against the repository itself.
//
//   node check.mjs [repo] [other.md]... [--json]
//
// Other Markdown files (relative to the repository) are checked too: guides, moved content.
//
// Errors (exit 1): paths, links, imports, package scripts or make/just targets that do not exist,
// possible secrets. Warnings: size, long bullets, stale or vague wording, duplicates, bridges.
// It proves that a line points at something real, not that the line is true or useful.
import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, readFileSync, realpathSync } from "node:fs";
import { basename, dirname, join, normalize, posix, relative, resolve } from "node:path";

const argv = process.argv.slice(2);
const json = argv.includes("--json");
const unknown = argv.find((a) => a.startsWith("--") && a !== "--json");
if (unknown) { console.error(`Unknown option ${unknown}`); process.exit(2); }
let root = resolve(argv.find((a) => !a.startsWith("--")) ?? ".");

let tracked;
const present = (path) => { try { return lstatSync(path); } catch { return null; } };
try {
	// Paths in instruction files are read from the repository root, even when a subfolder is given.
	root = execFileSync("git", ["-C", root, "rev-parse", "--show-toplevel"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
	tracked = execFileSync("git", ["-C", root, "ls-files", "-z", "--cached", "--others", "--exclude-standard"], { encoding: "utf8", maxBuffer: 1 << 28 }).split("\0").filter((f) => f && present(join(root, f)));
} catch { console.error(`${root} is not a readable Git repository.`); process.exit(2); }

const extra = argv.filter((a) => !a.startsWith("--")).slice(1);
for (const file of extra) if (!tracked.includes(normalize(file))) { console.error(`${file} is not a file of ${root}, or Git ignores it.`); process.exit(2); }
const NAMES = new Set(["AGENTS.md", "AGENTS.override.md", "CLAUDE.md"]);
let docs = tracked.filter((f) => extra.some((e) => normalize(e) === f) || NAMES.has(basename(f)) && !/(?:^|\/)(?:node_modules|vendor|assets|fixtures|templates)\//.test(f));
if (!docs.length) { console.error("No AGENTS.md or CLAUDE.md found."); process.exit(2); }

const KIB = 1024;
const CODEX_LIMIT = 32 * KIB; // project_doc_max_bytes default
const findings = [];
const report = (level, file, line, message) => findings.push({ level, file, line, message });
for (const file of docs) if (!existsSync(join(root, file))) report("error", file, 1, "Symbolic link to a file that does not exist");
docs = docs.filter((file) => existsSync(join(root, file)));
const words = (text) => text.split(/\s+/).filter(Boolean).length;
const read = (file) => readFileSync(join(root, file), "utf8");
const parents = (file) => { const out = []; let dir = dirname(file); for (;;) { out.push(dir); if (dir === ".") return out; dir = dirname(dir); } };
const inside = (path) => !relative(root, path).startsWith("..");

const STALE = /(?<![\p{L}\p{N}_])(?:currently|recently|as of (?:now|today|\d)|at the time of writing|historical(?:ly)?|no longer|used to be|actuellement|récemment|à ce jour|historique(?:ment)?|désormais|\d+(?:\/\d+)? (?:tests? )?(?:passed|passing|réussis))(?![\p{L}\p{N}_])/iu;
const VAGUE = /\b(?:clean code|best practices?|be careful|high[- ]quality|well[- ]structured|as appropriate|when necessary|production[- ]ready|bonnes pratiques|code propre|fais attention|si nécessaire)\b/iu;
const SECRET = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{40,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|eyJ[\w-]{15,}\.eyJ[\w-]{15,}\.[\w-]+)/;
// Subcommands of the package managers themselves, never package.json scripts.
const BUILTIN = new Set("run install i ci add remove rm update up upgrade exec dlx x create init link unlink publish pack audit outdated why list ls info view config cache login logout whoami version help patch dedupe import rebuild store workspace workspaces pm repl prune".split(" "));

function scriptsFor(dir) {
	for (const parent of [dir, ...parents(join(dir, "x")).slice(1)]) {
		const manifest = join(root, parent, "package.json");
		if (!existsSync(manifest)) continue;
		try { return { file: normalize(join(parent, "package.json")), scripts: JSON.parse(readFileSync(manifest, "utf8")).scripts ?? {} }; } catch { return null; }
	}
	return null;
}
function hasScript(manifest, name) {
	try { return name in (JSON.parse(readFileSync(join(root, manifest), "utf8")).scripts ?? {}); } catch { return false; }
}
function targetsFor(dir, names) {
	for (const parent of [dir, ...parents(join(dir, "x")).slice(1)]) for (const name of names) {
		const path = join(root, parent, name);
		if (existsSync(path)) return { file: normalize(join(parent, name)), text: readFileSync(path, "utf8") };
	}
	return null;
}

// Returns the folder the next command runs in: `cd x` moves the lookup.
function checkCommand(code, dir, file, line) {
	let cwd = dir;
	for (const part of code.split(/&&|;|\|\|?/)) {
		const command = part.trim().replace(/^[($]\s*/, "").replace(/\)$/, "").replace(/^(?:[A-Z_][A-Z0-9_]*=\S*\s+)+/, "");
		const cd = /^cd\s+([\w./-]+)$/.exec(command);
		if (cd) {
			const target = [join(cwd, cd[1]), cd[1]].find((path) => existsSync(join(root, path)));
			if (target && inside(join(root, target))) cwd = target; else return dir;
			continue;
		}
		// Workspace selectors change the manifest: out of scope.
		if (/\s(?:--filter|-F|--workspaces?|-ws?|--recursive|-r|--prefix|--cwd|-C)\b/.test(command)) continue;
		const run = /^(bun|npm|pnpm|yarn)\s+run\s+(?:-\S+\s+)*([\w:.][\w:.-]*)(?=\s|$)/.exec(command) ?? /^(npm)\s+(test|start|stop)(?=\s|$)/.exec(command);
		const short = /^(?:bun(?!\s+(?:build|test)\b)|pnpm|yarn)\s+([a-z][\w:.-]*)(?=\s|$)/.exec(command);
		const name = run?.[2] ?? (short && !BUILTIN.has(short[1]) ? short[1] : null);
		if (name && !/\.[cm]?[jt]sx?$/.test(name)) {
			const found = scriptsFor(cwd);
			if (found && !(name in found.scripts)) {
				const other = run && tracked.find((f) => basename(f) === "package.json" && f !== found.file && hasScript(f, name));
				if (other) report("warning", file, line, `\`${command}\`: not a script in ${found.file}, but in ${other}. Say from which folder to run it`);
				else if (run && run[1] !== "bun") report("error", file, line, `\`${command}\`: no script "${name}" in ${found.file}`);
				else report("warning", file, line, `\`${command}\`: "${name}" is not a script in ${found.file} (fine if it is a local binary)`);
			}
		}
		const make = /^(make|just)\s+([\w.-]+)(?:\s|$)/.exec(command);
		if (make && !make[2].startsWith("-")) {
			const found = targetsFor(cwd, make[1] === "make" ? ["Makefile", "makefile", "GNUmakefile"] : ["justfile", "Justfile", ".justfile"]);
			const escaped = make[2].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			const declared = found && (new RegExp(`^@?${escaped}(?:\\s[^:]*)?:(?!=)|^[\\w.-]+(?:[ \\t]+[\\w.-]+)*[ \\t]+${escaped}(?:[ \\t]+[\\w.-]+)*[ \\t]*:(?!=)`, "m").test(found.text) || /^\s*-?(?:include|import)\b(?!.*\.env)/m.test(found.text));
			if (found && !declared) report("error", file, line, `\`${command}\`: no target "${make[2]}" in ${found.file}`);
		}
	}
	return cwd;
}

const EXT = /\.(?:[cm]?[jt]sx?|json[c5]?|md|mdx|css|scss|svelte|vue|astro|html|ya?ml|toml|sql|py|go|rs|rb|java|kt|swift|dart|php|sh|proto|graphql|prisma|xml|txt|svg|png)$/;
function checkPath(raw, dir, file, line) {
	const text = raw.replace(/^\.\//, "").replace(/#.*$/, "").replace(/(?::L?\d+(?:-L?\d+)?)+$/, "");
	// Skip placeholders, globs, URLs, packages, routes, branches, home and absolute paths.
	if (/^[\w.-]+\.md$/.test(text) && !tracked.some((f) => basename(f) === text)) report("warning", file, line, `\`${raw}\`: no file has this name`);
	if (/^(?:localhost(?::\d+)?|(?:[\w-]+\.)+(?:com|org|net|io|dev|app|fr|eu|ai|sh|co))(?::\d+)?\//.test(text)) return;
	if (!text.includes("/") || /\)$/.test(text) || /[\s*<>{}$?|=,;"'…]|\.\.\.|^[/~@#]|:\/\/|^(?:origin|feat|fix|application|image|text)\//.test(text)) return;
	if (![".", ...parents(file)].some((base) => existsSync(join(root, base, text.split("/")[0]))) && !EXT.test(text)) return;
	if ([dir, "."].some((base) => existsSync(join(root, base, text)))) return;
	const trimmed = text.replace(/\/$/, "");
	const matches = tracked.filter((f) => f.endsWith(`/${trimmed}`) || f.includes(`/${trimmed}/`));
	if (matches.length) report("warning", file, line, `\`${raw}\` is not relative to the file or the root; did you mean ${matches[0].slice(0, matches[0].indexOf(trimmed) + trimmed.length)}?`);
	else if (EXT.test(text) || text.endsWith("/")) report("error", file, line, `\`${raw}\` does not exist`);
	else report("warning", file, line, `\`${raw}\` does not exist (ignore if it is not a path)`);
}

// Code names (camelCase, PascalCase, UPPER_CASE) that no tracked non-Markdown file contains.
const namesSeen = new Map();
function checkName(raw, file, line) {
	const name = /^([A-Za-z_$][\w$]*)(?:\(\))?$/.exec(raw)?.[1];
	if (!name || name.length < 5 || !/[a-z][A-Z]|[A-Z0-9]_[A-Z0-9]/.test(name)) return;
	if (!namesSeen.has(name)) {
		let found = true;
		try { execFileSync("git", ["-C", root, "grep", "-qwF", "--untracked", "-e", name, "--", ".", ":!*.md"], { stdio: "ignore" }); } catch (error) { found = error.status !== 1; }
		namesSeen.set(name, found);
	}
	if (!namesSeen.get(name)) report("warning", file, line, `\`${raw}\` appears nowhere in the code: renamed, or the name of a dependency or service? Find out before deleting the line`);
}

const bulletsSeen = new Map();
const summaries = [];
for (const file of docs) {
	const path = join(root, file);
	const dir = dirname(file);
	if (lstatSync(path).isSymbolicLink()) {
		const target = realpathSync(path);
		summaries.push({ file, symlink: relative(root, target) });
		continue;
	}
	const source = read(file);
	const bytes = Buffer.byteLength(source);
	const lines = source.replace(/\r?\n$/, "").split(/\r?\n/);
	summaries.push({ file, bytes, lines: lines.length, words: words(source) });
	if (!source.trim()) { report("warning", file, 1, "The file is empty"); continue; }
	if (lines.length > 200) report("warning", file, 1, `${lines.length} lines: above 200, adherence drops. Move detail to nested files, skills or docs`);

	let fence = null;
	let generated = false;
	let cwd = dir;
	let bullet = null;
	const flush = () => {
		if (!bullet) return;
		const count = words(bullet.text);
		if (count > 60) report("warning", file, bullet.line, `${count}-word bullet: split it, or move the detail where the work happens`);
		const key = bullet.text.toLowerCase().replace(/\s+/g, " ").trim();
		if (count >= 6) {
			const first = bulletsSeen.get(key);
			if (first) report("warning", file, bullet.line, `Same bullet as ${first}: keep one copy`);
			else bulletsSeen.set(key, `${file}:${bullet.line}`);
		}
		bullet = null;
	};
	lines.forEach((text, index) => {
		const line = index + 1;
		if (SECRET.test(text)) report("error", file, line, "Possible secret");
		if (/<!--\s*[\w.-]+:(?:start|begin)\b/i.test(text)) generated = true;
		if (/<!--\s*[\w.-]+:(?:end|stop)\b/i.test(text)) { generated = false; return; }
		const mark = /^\s*(`{3,}|~{3,})\s*(\w*)(.*)$/.exec(text);
		// Only a bare mark at least as long as the opening one closes a block.
		if (mark && (!fence || (!mark[2] && !mark[3].trim() && mark[1].startsWith(fence.mark)))) {
			flush();
			fence = fence ? null : { mark: mark[1], shell: /^(?:|sh|bash|zsh|fish|shell|console|powershell)$/i.test(mark[2]) };
			cwd = dir;
			return;
		}
		if (fence) { if (fence.shell) cwd = checkCommand(text.replace(/\s+#\s.*$/, ""), cwd, file, line); return; }

		const start = /^\s*(?:[-*+]|\d+[.)])\s+(.*)/.exec(text);
		if (start) { flush(); bullet = { line, text: start[1] }; }
		else if (bullet && /^\s+\S/.test(text)) bullet.text += ` ${text.trim()}`;
		else flush();

		for (const [, code] of text.matchAll(/(?<!`)`([^`]+)`(?!`)/g)) { checkCommand(code, dir, file, line); checkPath(code, dir, file, line); checkName(code, file, line); }
		const prose = text.replace(/`[^`]*`/g, "");
		for (const [, target] of [...prose.matchAll(/\]\(<?((?:[^()\s>]|\([^()\s]*\))+)>?(?:\s+"[^"]*")?\)/g), ...prose.matchAll(/^\s*\[([^\]]+)\]:\s*<?(\S+?)>?(?:\s|$)/g)].map((m) => [m[0], m[2] ?? m[1]])) {
			if (/^(?:[a-z][\w+.-]*:|#|\/)/i.test(target)) continue;
			let clean = target.replace(/[#?].*$/, "");
			try { clean = decodeURIComponent(clean); } catch { /* literal percent sign */ }
			if (clean && !existsSync(join(root, dir, clean))) report("error", file, line, `Broken link: ${target}`);
		}
		// Claude Code imports: @path, outside code. An npm scope or a login has no file extension.
		for (const [, target] of prose.matchAll(/(?:^|\s)@((?:\.{0,2}\/)?[\w./-]+\.\w+)\b/g)) {
			if (target.endsWith(".md") && !existsSync(join(root, dir, target))) report("error", file, line, `Import not found: @${target}`);
		}
		if (generated) return;
		const stale = STALE.exec(prose);
		if (stale) report("warning", file, line, `"${stale[0]}": state the rule as it is now, or delete the history`);
		const vague = VAGUE.exec(prose);
		if (vague) report("warning", file, line, `"${vague[0]}": not checkable, name the concrete behaviour`);
	});
	flush();
}

// What Codex concatenates from the root down to each directory.
const sizes = new Map(summaries.filter((s) => s.bytes !== undefined).map((s) => [s.file, s.bytes]));
const codexFile = (dir) => ["AGENTS.override.md", "AGENTS.md"].map((n) => posix.join(dir, n)).find((f) => sizes.get(f));
for (const dir of new Set(docs.filter((f) => NAMES.has(basename(f)) && basename(f) !== "CLAUDE.md").map(dirname))) {
	const chain = parents(join(dir, "x")).map(codexFile).filter(Boolean);
	const total = chain.reduce((sum, f) => sum + sizes.get(f), 0);
	if (total > CODEX_LIMIT && codexFile(dir)) report("warning", codexFile(dir), 1, `Root-to-here chain is ${(total / KIB).toFixed(1)} KiB, over Codex's 32 KiB default: the end is not read`);
}

// Claude Code reads AGENTS.md on its own only when no CLAUDE.md applies.
for (const file of docs.filter((f) => basename(f) === "AGENTS.md")) {
	const dir = dirname(file);
	const sibling = posix.join(dir, "CLAUDE.md");
	if (docs.includes(sibling)) {
		const linked = [sibling, file].some((f) => lstatSync(join(root, f)).isSymbolicLink()) ? realpathSync(join(root, sibling)) === realpathSync(join(root, file)) : /(?:^|\s)@(?:\.\/)?AGENTS\.md\b/m.test(read(sibling));
		if (!linked) report("warning", sibling, 1, "Does not import @AGENTS.md: Claude Code will not see the AGENTS.md beside it");
	} else if (docs.some((f) => basename(f) === "CLAUDE.md")) {
		report("warning", file, 1, "No CLAUDE.md beside it while the repository has others: Claude Code may skip this file. Bridge every AGENTS.md, or none");
	}
}

findings.sort((a, b) => (a.level === b.level ? a.file.localeCompare(b.file) || a.line - b.line : a.level === "error" ? -1 : 1));
const errors = findings.filter((f) => f.level === "error").length;
if (json) console.log(JSON.stringify({ root, files: summaries, findings }, null, 2));
else {
	for (const s of summaries) console.log(s.symlink !== undefined ? `${s.file} -> ${s.symlink}` : `${s.file}: ${s.lines} lines, ${s.words} words, ${(s.bytes / KIB).toFixed(1)} KiB`);
	console.log();
	for (const f of findings) console.log(`${f.level.toUpperCase().padEnd(7)} ${f.file}:${f.line}  ${f.message}`);
	console.log(`${findings.length ? "\n" : ""}${errors} errors, ${findings.length - errors} warnings`);
}
process.exitCode = errors ? 1 : 0;
