import assert from "node:assert/strict";
import { test } from "node:test";
import { workRow } from "./work-row.js";

/** @type {import("../lib/types.ts").WorkRow} */
const example = {
	years: "Years",
	title: "Title",
	text: "Text",
	tags: ["One", "Two"],
	image: { src: "/shot.png", alt: "Shot", width: 8, height: 4 },
};

const logoRow = {
	...example,
	image: { src: "/logo.svg", alt: "", width: 8, height: 2, logo: true },
};

test("is an item of the work section, with a layout inside", () => {
	const markup = String(workRow(example));

	assert.match(
		markup,
		/^<article class="work__item work-row">\s*<div class="work-row__layout">/,
	);
});

test("shows a screenshot as is, with its text, size and lazy loading", () => {
	const markup = String(workRow(example));

	assert.match(markup, /<div class="work-row__thumb"><img src="\/shot\.png"/);
	assert.match(
		markup,
		/alt="Shot" width="270"\s+height="135" loading="lazy"/,
	);
});

test("offers the AVIF first, with the image as the fallback", () => {
	const markup = String(workRow({
		...example,
		image: { ...example.image, avif: "/shot.avif" },
	}));

	assert.match(
		markup,
		/<picture><source srcset="\/shot\.avif" type="image\/avif"><img/,
	);
	assert.match(markup, /<img src="\/shot\.png"/);
});

test("has no picture element without an AVIF", () => {
	assert.doesNotMatch(String(workRow(example)), /<picture>|<source/);
});

test("shows a logo on a tile, with empty alt text", () => {
	const markup = String(workRow(logoRow));

	assert.match(
		markup,
		/<div class="work-row__thumb" data-variant="logo"><img src="\/logo\.svg"/,
	);
	assert.match(markup, /alt=""/);
});

test("puts the years, title, text and tags in that order", () => {
	const markup = String(workRow(example));

	assert.deepEqual(
		[...markup.matchAll(/class="(work-row__\w+|tags)"/g)]
			.map(([, name]) => name)
			.filter((name) => !/layout|thumb|body/.test(name)),
		["work-row__years", "work-row__title", "work-row__text", "tags"],
	);
	assert.match(markup, /<h3 class="work-row__title">Title<\/h3>/);
});

test("escapes the text", () => {
	const markup = String(workRow({ ...example, title: "<b>" }));

	assert.match(markup, /&lt;b&gt;/);
});