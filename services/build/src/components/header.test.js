import assert from "node:assert/strict";
import { test } from "node:test";
import site from "../content/en/site.json" with { type: "json" };
import { header } from "./header.js";

/** @type {import("../lib/types.ts").Translation[]} */
const translations = [
	{ lang: "es", label: "Español", path: "/es/" },
	{ lang: "nl", label: "Nederlands", path: "/nl/" },
];

/** @param {Partial<import("../lib/types.ts").PageContext>} [context] */
const render = (context) => String(header({
	lang: "en",
	site,
	translations: [],
	...context,
}));

test("links every nav item to its section on the home page", () => {
	const markup = render();

	for (const { id, label } of site.header.nav) {
		assert.ok(markup.includes(`<a href="/en/#${id}">${label}</a>`));
	}
});

test("marks only the current nav item, with the motif bar", () => {
	const markup = render({ current: "work" });

	assert.ok(markup.includes(
		`<a href="/en/#work" class="motif" aria-current="true">`,
	));
	assert.equal(markup.match(/aria-current/g)?.length, 1);
	assert.equal(markup.match(/class="motif"/g)?.length, 1);
});

test("marks no nav item when the page names none", () => {
	assert.doesNotMatch(render(), /aria-current|class="motif"/);
});

test("renders one language link per translation", () => {
	const markup = render({ translations });

	assert.equal(markup.match(/hreflang=/g)?.length, 2);
	assert.match(markup, /href="\/es\/"\s+hreflang="es"\s+lang="es"/);
	assert.match(markup, /href="\/nl\/"\s+hreflang="nl"\s+lang="nl"/);
});

test("gives each language link its code and its name", () => {
	const markup = render({ translations });

	for (const [code, name] of [["ES", "Español"], ["NL", "Nederlands"]]) {
		assert.ok(markup.includes(
			`<span class="header__language-code">${code}</span> `
				+ `<span class="header__language-name">${name}</span>`,
		));
	}
});

test("renders no language link without translations", () => {
	assert.doesNotMatch(render(), /hreflang=/);
});

test("keeps the logo, the nav and the tools in reading order", () => {
	const markup = render({ translations });
	const positions = ["header__logo", "header__nav", "header__tools"]
		.map((name) => markup.indexOf(name));

	assert.deepEqual(positions, positions.toSorted((a, b) => a - b));
	assert.ok(positions.every((position) => position > -1));
});