import assert from "node:assert/strict";
import { test } from "node:test";
import { hero } from "./hero.js";

/** @type {import("../lib/types.ts").Hero} */
const example = {
	eyebrow: ["One", "Two", "Three"],
	name: "Example name",
	intro: "An intro.",
	availability: {
		status: "Available",
		text: "for work",
		link: { label: "Get in touch", section: "contact" },
	},
	info: [{ icon: "map-pin", label: "A fact" }],
};

test("puts the name in the page's one h1", () => {
	assert.match(
		String(hero(example, "en")),
		/<h1 class="hero__name">Example name<\/h1>/,
	);
});

test("puts a dot after every eyebrow part but the last", () => {
	const markup = String(hero(example, "en"));

	assert.match(markup, />One ·<\/span>/);
	assert.match(markup, />Two ·<\/span>/);
	assert.match(markup, />Three<\/span>/);
});

test("renders the availability box in the given language", () => {
	assert.match(String(hero(example, "es")), /href="\/es\/#contact"/);
});

test("renders the info row", () => {
	assert.match(String(hero(example, "en")), /class="info-row"/);
});

test("escapes the text", () => {
	const markup = String(hero({ ...example, intro: "<b>" }, "en"));

	assert.match(markup, /&lt;b&gt;/);
});