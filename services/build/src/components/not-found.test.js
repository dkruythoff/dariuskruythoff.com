import assert from "node:assert/strict";
import { test } from "node:test";
import { notFound } from "./not-found.js";

/** @type {import("../lib/types.ts").NotFound} */
const example = {
	eyebrow: "404 · Not found",
	heading: "A heading",
	lines: ["Line one.", "Line two:"],
	links: [
		{ label: "Home", href: "/en/", primary: true },
		{ label: "Work", href: "/en/#work" },
	],
};

test("puts the heading in the page's one h1", () => {
	assert.match(
		String(notFound(example)),
		/<h1 class="not-found__heading">A heading<\/h1>/,
	);
});

test("hides the illustration from screen readers", () => {
	assert.match(
		String(notFound(example)),
		/<svg class="not-found__illustration"\s+aria-hidden="true"/,
	);
});

test("breaks the text between its lines only", () => {
	const markup = String(notFound(example));

	assert.match(markup, /Line one\.<br>Line two:/);
	assert.equal(markup.match(/<br>/g)?.length, 1);
});

test("renders a button per link, the primary first", () => {
	const markup = String(notFound(example));

	assert.match(markup, /href="\/en\/" data-variant="primary"/);
	assert.match(markup, /href="\/en\/#work"/);
});

test("escapes the text", () => {
	const markup = String(notFound({ ...example, heading: "<b>" }));

	assert.match(markup, /&lt;b&gt;/);
});