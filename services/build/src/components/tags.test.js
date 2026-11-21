import assert from "node:assert/strict";
import { test } from "node:test";
import { tags } from "./tags.js";

test("renders one list item per tag, in order", () => {
	const markup = String(tags(["Vue", "TypeScript"]));

	assert.match(markup, /^<ul class="tags">/);
	assert.deepEqual(
		[...markup.matchAll(/<li class="tags__item">([^<]*)<\/li>/g)]
			.map(([, name]) => name),
		["Vue", "TypeScript"],
	);
});

test("escapes the tag names", () => {
	assert.match(String(tags(["<b>"])), /&lt;b&gt;/);
});

test("renders nothing for no tags", () => {
	assert.equal(String(tags([])), "");
});