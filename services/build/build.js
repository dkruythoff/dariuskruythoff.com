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
import { layout } from "./src/layouts/default.js";

const source = "src";
const output = "dist";

/** @param {string} path */
const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));

const entries = await readdir(join(source, "content"), { withFileTypes: true });
const languages = entries
	.filter((entry) => entry.isDirectory())
	.map((entry) => entry.name);

await rm(output, { recursive: true, force: true });
await cp(join(source, "assets"), output, { recursive: true });

// src/pages/about/index.js takes its text from src/content/<lang>/pages/about/index.json
// and is written to dist/<lang>/about/index.html.
for await (const file of glob("**/*.js", { cwd: join(source, "pages") })) {
	if (file.endsWith(".test.js")) continue;

	const { render, current } = await import(`./${source}/pages/${file}`);

	for (const lang of languages) {
		const content = join(source, "content", lang);
		const context = {
			lang,
			current,
			site: await readJson(join(content, "site.json")),
			page: await readJson(join(content, "pages", file.replace(/\.js$/, ".json"))),
		};
		const target = join(output, lang, file.replace(/\.js$/, ".html"));

		await mkdir(dirname(target), { recursive: true });
		await writeFile(target, String(layout(context, render(context))));
	}
}