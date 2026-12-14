#!/usr/bin/env node
// WCAG 2 contrast of the colour actually rendered (alpha composited in sRGB).
//
//   node contrast.mjs <foreground> <background> [backdrop]
//   node contrast.mjs --tokens app.css [theme.css…] [<foreground token> <background token>]
//   node contrast.mjs --pairs pairs.json      [{ "name", "fg", "bg", "backdrop"?, "min"? }]
//
// Hex is read as CSS, #rrggbbaa: move the alpha of an Android or Flutter #AARRGGBB to the end.
// Accepts #rgb(a), #rrggbb(aa), rgb(), hsl(), oklch(), oklab(), white, black.
// --tokens resolves var(), --alpha() and color-mix() in each theme of CSS custom properties.
// Without token names, it tries every x-foreground on x, and text tokens on the main surfaces:
// check in the code which of these pairs really exist. Colours imported from a package are
// "not measured" unless you also pass its CSS file (Tailwind's is found when installed).
// `backdrop` is the opaque surface under a translucent background (default: white).
// With --pairs, exits 1 when a pair is unreadable or below its `min` (default 4.5).
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const clamp = (x) => Math.min(1, Math.max(0, x));
const encode = (x) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
const decode = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const number = (text, scale = 1) => {
	const value = text === "none" ? 0 : text.endsWith("%") ? (parseFloat(text) / 100) * scale : parseFloat(text);
	if (!Number.isFinite(value)) throw new Error(`Cannot read "${text}"`);
	return value;
};
const angle = (text) => {
	const value = number(text);
	if (text.endsWith("turn")) return value * 360;
	if (text.endsWith("grad")) return value * 0.9;
	return text.endsWith("rad") ? (value * 180) / Math.PI : value;
};

function oklab(L, a, b) {
	const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	const linear = [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
	return { rgb: linear.map((x) => clamp(encode(x))), clipped: linear.some((x) => x < -0.001 || x > 1.001) };
}

export function parse(input) {
	const text = input.trim().toLowerCase();
	if (text === "transparent") return { rgb: [0, 0, 0], alpha: 0 };
	if (text === "white") return { rgb: [1, 1, 1], alpha: 1 };
	if (text === "black") return { rgb: [0, 0, 0], alpha: 1 };
	if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(text)) {
		let hex = text.slice(1);
		if (hex.length < 5) hex = [...hex].map((c) => c + c).join("");
		const [r, g, b, a = 1] = hex.match(/../g).map((pair) => parseInt(pair, 16) / 255);
		return { rgb: [r, g, b], alpha: a };
	}
	const match = /^(rgba?|hsla?|oklch|oklab)\(([^()]+)\)$/.exec(text);
	if (!match) throw new Error(`Unsupported colour "${input}". Convert named colours, var() and color-mix() first, and write the opacity inside the colour: #rrggbbaa or rgb(r g b / 25%).`);
	const parts = match[2].split(/[\s,/]+/).filter(Boolean);
	if (parts.length !== 3 && parts.length !== 4) throw new Error(`Expected 3 or 4 components in "${input}"`);
	const [x, y, z] = parts;
	const alpha = parts[3] === undefined ? 1 : clamp(number(parts[3]));
	if (match[1].startsWith("rgb")) return { rgb: [x, y, z].map((c) => clamp(number(c, 255) / 255)), alpha };
	if (match[1].startsWith("hsl")) {
		const [h, s, l] = [angle(x), clamp(parseFloat(y) / 100), clamp(parseFloat(z) / 100)];
		const channel = (n) => {
			const k = (((n + h / 30) % 12) + 12) % 12;
			return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
		};
		return { rgb: [channel(0), channel(8), channel(4)], alpha };
	}
	if (match[1] === "oklab") return { ...oklab(number(x), number(y, 0.4), number(z, 0.4)), alpha };
	const [chroma, hue] = [Math.max(0, number(y, 0.4)), (angle(z) * Math.PI) / 180];
	return { ...oklab(number(x), chroma * Math.cos(hue), chroma * Math.sin(hue)), alpha };
}

const over = (top, bottom) => top.rgb.map((c, i) => c * top.alpha + bottom[i] * (1 - top.alpha));
const luminance = (rgb) => rgb.map(decode).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const hex = (rgb) => `#${rgb.map((c) => Math.round(c * 255).toString(16).padStart(2, "0")).join("")}`.toUpperCase();

export function contrast(fg, bg, backdrop = "white") {
	const [f, b, base] = [parse(fg), parse(bg), parse(backdrop)];
	if (base.alpha < 1) throw new Error("The backdrop must be opaque");
	const surface = over(b, base.rgb);
	const text = over(f, surface);
	const [hi, lo] = [luminance(text), luminance(surface)].sort((p, q) => q - p);
	return { ratio: (hi + 0.05) / (lo + 0.05), fg: hex(text), bg: hex(surface), clipped: Boolean(f.clipped || b.clipped || base.clipped) };
}

// Floor, never round: 4.499 is a failure, not "4.5".
const show = (ratio) => (Math.floor(ratio * 100 + 1e-9) / 100).toFixed(2);

// Splits on top-level separators: "in oklab, rgb(0 0 0 / 2%) 10%, white" → 3 parts.
function split(text, separator) {
	const parts = [""];
	let depth = 0;
	for (const c of text) {
		if (c === "(") depth++;
		if (c === ")") depth--;
		if (depth === 0 && separator.test(c)) parts.push("");
		else parts[parts.length - 1] += c;
	}
	return parts.map((part) => part.trim()).filter(Boolean);
}

// { light: Map, dark: Map, … } from the custom properties of the files, later ones winning.
function readThemes(paths) {
	const base = new Map([["--color-white", "white"], ["--color-black", "black"]]);
	const themes = new Map([["light", base]]);
	// Tailwind v4 default palette, when the dependency is installed.
	for (let dir = dirname(resolve(paths[0])); ; dir = dirname(dir)) {
		const tailwind = join(dir, "node_modules/tailwindcss/theme.css");
		if (existsSync(tailwind)) { paths = [tailwind, ...paths]; break; }
		if (dir === dirname(dir)) break;
	}
	for (const path of paths) {
		const css = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
		const stack = [];
		let last = 0;
		for (const match of css.matchAll(/[{};]|(?<![\w-])(--[\w-]+)\s*:\s*([^;{}]+)/g)) {
			if (match[0] === "{") stack.push(css.slice(last, match.index).trim());
			else if (match[0] === "}") stack.pop();
			else if (match[1]) {
				const context = stack.join(" ");
				const named = /\[data-theme=["']?([\w-]+)/.exec(context)?.[1];
				const name = /dark/i.test(context) && !/light/i.test(context) ? "dark" : named && named !== "light" ? named : "light";
				// Only theme-level blocks: a component redefining a token is another story.
				if (stack.every((s) => /^(?:@theme|@layer|@media|@supports|:root|:host|html|&?\s*[.[]?(?:dark|light|data-theme|data-mode)|\*)/i.test(s))) {
					if (!themes.has(name)) themes.set(name, new Map());
					themes.get(name).set(match[1], match[2].trim());
				}
			}
			last = match.index + match[0].length;
		}
	}
	for (const [name, map] of themes) if (map !== base) themes.set(name, new Map([...base, ...map]));
	return themes;
}

// Colour as { rgb, alpha } of a token value, following its references.
function resolveColour(value, theme, depth = 0) {
	if (depth > 20) throw new Error("circular reference");
	const text = value.trim();
	const next = (v) => resolveColour(v, theme, depth + 1);
	const call = /^([\w-]+)\(([\s\S]*)\)$/.exec(text);
	if (call?.[1] === "var") {
		const [name, ...fallback] = split(call[2], /,/);
		if (theme.has(name)) return next(theme.get(name));
		if (fallback.length) return next(fallback.join(","));
		throw new Error(`${name} is not defined here`);
	}
	if (call?.[1] === "--alpha") {
		const [colour, alpha] = split(call[2], /\//);
		const c = next(colour);
		return { ...c, alpha: c.alpha * number(alpha) };
	}
	if (call?.[1] === "color-mix") {
		const [, first, second] = split(call[2], /,/);
		const read = (part) => { const p = /\s([\d.]+)%$/.exec(part); return { colour: next(p ? part.slice(0, p.index) : part), share: p ? Number(p[1]) / 100 : null }; };
		const [a, b] = [read(first), read(second)];
		const share = a.share ?? (b.share === null ? 0.5 : 1 - b.share);
		// Mixing with transparent only changes the opacity. Other mixes: sRGB, close enough to spot a failure.
		if (b.colour.alpha === 0) return { ...a.colour, alpha: a.colour.alpha * share };
		if (a.colour.alpha === 0) return { ...b.colour, alpha: b.colour.alpha * (1 - share) };
		return { rgb: a.colour.rgb.map((c, i) => c * share + b.colour.rgb[i] * (1 - share)), alpha: a.colour.alpha * share + b.colour.alpha * (1 - share), approximate: true };
	}
	// shadcn v3: hsl(var(--x)) and bare "0 0% 100%" triples.
	const inner = text.replace(/var\((--[\w-]+)\)/g, (all, name) => theme.get(name) ?? all);
	return parse(/^-?[\d.]+(?:deg)? [\d.]+% [\d.]+%$/.test(inner) ? `hsl(${inner})` : inner);
}

function tokenReport(args) {
	const paths = args.filter((a) => /\.\w+$/.test(a));
	const names = args.filter((a) => !/\.\w+$/.test(a)).map((a) => `--${a.replace(/^-+/, "")}`);
	if (!paths.length || (names.length !== 0 && names.length !== 2)) throw new Error("Usage: contrast.mjs --tokens app.css [more.css] [<foreground token> <background token>]");
	console.log("| Theme | Text | Background | Ratio | 4.5 | 3 |\n| --- | --- | --- | --- | --- | --- |");
	for (const [theme, tokens] of readThemes(paths)) {
		const find = (name) => [name, name.replace("--", "--color-")].find((n) => tokens.has(n));
		let pairs = names.length ? [names] : [];
		if (!names.length) {
			for (const name of tokens.keys()) if (name.endsWith("-foreground") && !name.startsWith("--color-") && find(name.slice(0, -11))) pairs.push([name, find(name.slice(0, -11))]);
			const surfaces = ["--background", "--bg", "--surface", "--card", "--popover", "--muted"].map(find).filter(Boolean);
			const texts = [...tokens.keys()].filter((n) => /^--(?:color-)?(?:foreground|text|muted-foreground|text-[\w-]+|link|primary|accent|destructive|success|warning|danger|error|info|primary-ink|[\w-]+-ink)$/.test(n) && !/^-?[\d.]+(?:px|r?em|%)?$/.test(tokens.get(n)) && !(n.startsWith("--color-") && tokens.has(n.replace("--color-", "--"))));
			for (const text of texts) for (const surface of surfaces) if (text !== surface) pairs.push([text, surface]);
			pairs = [...new Map(pairs.map((p) => [p.join(), p])).values()];
		}
		for (const [fg, bg] of pairs) {
			try {
				const [f, b] = [fg, bg].map((name) => resolveColour(`var(${find(name) ?? name})`, tokens));
				const page = find("--background") ? resolveColour(`var(${find("--background")})`, tokens) : parse(theme === "dark" ? "black" : "white");
				const surface = over(b, page.alpha < 1 ? over(page, [1, 1, 1]) : page.rgb);
				const [hi, lo] = [luminance(over(f, surface)), luminance(surface)].sort((p, q) => q - p);
				const ratio = (hi + 0.05) / (lo + 0.05);
				console.log(`| ${theme} | ${fg} | ${bg} | ${f.approximate || b.approximate ? "≈ " : ""}${show(ratio)}:1 | ${ratio >= 4.5 ? "pass" : "FAIL"} | ${ratio >= 3 ? "pass" : "FAIL"} |`);
			} catch (error) { console.log(`| ${theme} | ${fg} | ${bg} | not measured: ${error.message.slice(0, 80)} | | |`); }
		}
	}
}

const args = process.argv.slice(2);
try {
	if (args[0] === "--tokens") tokenReport(args.slice(1));
	else if (args[0] === "--pairs" && args[1]) {
		let failed = 0;
		for (const { name, fg, bg, backdrop, min = 4.5 } of JSON.parse(readFileSync(args[1], "utf8"))) {
			let result;
			try {
				if (!Number.isFinite(min)) throw new Error("min must be a number");
				result = contrast(fg, bg, backdrop);
			} catch (error) { failed++; console.log(`ERROR  ${name ?? `${fg} on ${bg}`}: ${error.message}`); continue; }
			const pass = result.ratio >= min;
			if (!pass) failed++;
			console.log(`${pass ? "PASS" : "FAIL"}  ${show(result.ratio)}:1 (min ${min})  ${name ?? `${fg} on ${bg}`}${result.clipped ? "  [outside sRGB, clipped]" : ""}`);
		}
		process.exitCode = failed ? 1 : 0;
	} else if (args.length === 2 || args.length === 3) {
		const result = contrast(...args);
		const verdict = (min) => (result.ratio >= min ? "pass" : "FAIL");
		console.log(`${show(result.ratio)}:1  ${result.fg} on ${result.bg}${result.clipped ? "  [outside sRGB, clipped]" : ""}`);
		console.log(`text AA 4.5: ${verdict(4.5)} | large text, controls, focus 3: ${verdict(3)} | text AAA 7: ${verdict(7)}`);
	} else {
		console.error("Usage: contrast.mjs <foreground> <background> [backdrop] | --tokens app.css | --pairs pairs.json");
		process.exitCode = 2;
	}
} catch (error) {
	console.error(error.message);
	process.exitCode = 2;
}
