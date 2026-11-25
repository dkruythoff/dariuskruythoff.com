import assert from "node:assert/strict";
import { test } from "node:test";
import { textRows } from "./text-rows.js";

/** @type {import("../lib/types.ts").TextRow[]} */
const example = [
	{ title: "First", text: "The first text." },
	{ title: "Second", text: "The second text." },
];

test("renders one row per entry, in order, each a title and its text", () => {
	const markup = String(textRows(example));

	assert.match(
		markup,
		/^<div class="text-rows">\s*<div class="text-rows__layout">/,
	);
	const row = new RegExp(
		'<div class="text-rows__row">\\s*'
			+ '<h3 class="text-rows__title">([^<]*)</h3>\\s*'
			+ '<p class="text-rows__text">([^<]*)</p>',
		"g",
	);
	assert.deepEqual(
		[...markup.matchAll(row)].map(([, title, text]) => [title, text]),
		[["First", "The first text."], ["Second", "The second text."]],
	);
});

test("escapes the text", () => {
	const markup = String(textRows([{ title: "<b>", text: "<i>" }]));

	assert.match(markup, /&lt;b&gt;/);
	assert.match(markup, /&lt;i&gt;/);
});

test("renders nothing for no rows", () => {
	assert.equal(String(textRows([])), "");
});