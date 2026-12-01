import assert from "node:assert/strict";
import { test } from "node:test";
import { featuredWork } from "./featured-work.js";

/** @type {import("../lib/types.ts").FeaturedWork} */
const example = {
	meta: "Meta",
	title: "Title",
	text: "Text",
	tags: ["One", "Two"],
	link: { label: "Code", href: "https://example.com/" },
	storybook: { src: "/back.png", alt: "Back", width: 10, height: 5 },
	app: { src: "/front.png", alt: "Front", width: 10, height: 4 },
};

test("shows Storybook first, then the app in front of it", () => {
	const markup = String(featuredWork(example));

	assert.deepEqual(
		[...markup.matchAll(/<img class="featured-work__shot" src="([^"]*)"/g)]
			.map(([, src]) => src),
		["/back.png", "/front.png"],
	);
});

test("gives each screenshot its text, size and lazy loading", () => {
	const markup = String(featuredWork(example));

	assert.match(
		markup,
		/alt="Back"\s+width="494" height="247" loading="lazy"/,
	);
	assert.match(
		markup,
		/alt="Front"\s+width="494" height="198" loading="lazy"/,
	);
});

test("is an item of the work section, with a third-level title", () => {
	const markup = String(featuredWork(example));

	assert.match(markup, /^<article class="work__item featured-work">/);
	assert.match(markup, /<h3 class="featured-work__title">Title<\/h3>/);
});

test("lists the tags and links to the code with the GitHub icon", () => {
	const markup = String(featuredWork(example));

	assert.match(markup, /<li class="tags__item">One<\/li>/);
	assert.match(
		markup,
		/<a class="featured-work__link" href="https:\/\/example\.com\/">\s*<svg/,
	);
	assert.match(markup, /#github"/);
});

test("escapes the text", () => {
	const markup = String(featuredWork({ ...example, title: "<b>" }));

	assert.match(markup, /&lt;b&gt;/);
});