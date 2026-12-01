import {
	cp,
	glob,
	mkdir,
	readdir,
	readFile,
	rm,
	writeFile,
} from "node:fs/promises";
import { dirname, join } from "node:path";
import { sprite } from "./src/lib/sprite.js";
import { CSS as heroFlowCss } from "./src/vendor/hero-flow.mjs";

const source = "src";
const output = "dist";
// For the footer's copyright line: the year the site was built.
const year = new Date().getFullYear();
// Where the site lives, for addresses that must be absolute, like a link
// preview's.
const origin = "https://dariuskruythoff.com";

/** @param {string} path */
const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));

/**
 * @param {string} target
 * @param {import("./src/lib/html.js").Html} document
 */
const write = async (target, document) => {
	await mkdir(dirname(target), { recursive: true });
	await writeFile(target, String(document));
};

const entries = await readdir(join(source, "content"), { withFileTypes: true });
const languages = entries
	.filter((entry) => entry.isDirectory())
	.map((entry) => entry.name);

/** @type {Record<string, typeof import("./src/content/en/site.json")>} */
const sites = {};
for (const lang of languages) {
	sites[lang] = await readJson(join(source, "content", lang, "site.json"));
}

// Empty the output folder instead of removing it: the local Caddy mounts it,
// and a removed folder leaves that mount on the deleted one.
await mkdir(output, { recursive: true });
for (const name of await readdir(output)) {
	await rm(join(output, name), { recursive: true, force: true });
}
await cp(join(source, "assets"), output, { recursive: true });

// Every file in src/icons becomes a symbol in /sprites.svg: src/icons/sun.svg
// is drawn with <use href="/sprites.svg#sun">. Hidden files, like the
// .DS_Store macOS leaves behind, are skipped; any other odd file stops the
// build.
const iconFolder = join(source, "icons");
const iconFiles = (await readdir(iconFolder))
	.filter((file) => !file.startsWith("."))
	.toSorted();
const icons = [];
for (const file of iconFiles) {
	icons.push({ file, svg: await readFile(join(iconFolder, file), "utf8") });
}
await writeFile(join(output, "sprites.svg"), sprite(icons));

// The wide hero animation's keyframes and layout, as the design delivered
// them (src/vendor/hero-flow.mjs). Pages that show it load /hero-flow.css.
await writeFile(join(output, "hero-flow.css"), heroFlowCss);

// src/pages/about/index.js takes its text from
// src/content/<lang>/pages/about/index.json and is written to
// dist/<lang>/about/index.html. Each page wraps itself in its layout. A page
// that exports `localised = false` gets no content and is written once,
// without a language prefix: src/pages/styleguide/index.js becomes
// dist/styleguide/index.html.
for await (const file of glob("**/*.js", { cwd: join(source, "pages") })) {
	if (file.endsWith(".test.js")) continue;

	const pageModule = await import(`./${source}/pages/${file}`);
	const { render, current, localised = true } = pageModule;
	const route = file.replace(/\.js$/, ".html");
	const contentFile = file.replace(/\.js$/, ".json");
	// The page's address after the language: "" for index.html, "about/" for
	// about/index.html.
	const pagePath = route.replace(/index\.html$/, "");

	if (!localised) {
		await write(join(output, route), render());
		continue;
	}

	for (const lang of languages) {
		const content = join(source, "content", lang);
		const context = {
			lang,
			current,
			year,
			url: `${origin}/${lang}/${pagePath}`,
			site: sites[lang],
			translations: languages
				.filter((language) => language !== lang)
				.map((language) => ({
					lang: language,
					label: sites[language].languageName,
					path: `/${language}/${pagePath}`,
				})),
			page: await readJson(join(content, "pages", contentFile)),
		};

		await write(join(output, lang, route), render(context));
	}
}