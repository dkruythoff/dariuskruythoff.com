import assert from "node:assert/strict";
import { test } from "node:test";
import { recommendations } from "./recommendations.js";

/** @type {import("../lib/types.ts").Recommendation} */
const written = {
	id: "first",
	name: "First Writer",
	role: "Role, Company",
	lang: "en",
	text: ["One.", "Two."],
};

/** @type {import("../lib/types.ts").Recommendation} */
const translated = {
	id: "second",
	name: "Second Writer",
	role: "Other role, Company",
	lang: "nl",
	text: ["Origineel."],
	translation: { note: "Translated from Dutch", text: ["Translated."] },
};

/** @param {import("../lib/types.ts").Recommendation[]} items */
const render = (items) => String(recommendations({
	translation: "translation",
	original: "original",
	items,
}, "en"));

test("renders a row per recommendation, in order, in stacked text rows", () => {
	const markup = render([written, translated]);

	assert.match(
		markup,
		new RegExp(
			'^<div class="text-rows" data-variant="stacked">\\s*'
				+ '<div class="text-rows__layout">',
		),
	);
	const caption = new RegExp(
		'<figure class="text-rows__row recommendation">\\s*'
			+ '<figcaption class="text-rows__title">\\s*([^<]*?)\\s*'
			+ '<span class="recommendation__role">([^<]*)</span>',
		"g",
	);
	assert.deepEqual(
		[...markup.matchAll(caption)].map(([, name, role]) => [name, role]),
		[
			["First Writer", "Role, Company"],
			["Second Writer", "Other role, Company"],
		],
	);
});

test("a quote in the page's language: a paragraph each, no choice", () => {
	const markup = render([written]);

	assert.match(
		markup,
		/<blockquote class="recommendation__text">\s*<p>One\.<\/p><p>Two\.<\/p>/,
	);
	assert.doesNotMatch(markup, /lang=/);
	assert.doesNotMatch(markup, /<input/);
});

test("a translated quote: a choice named by a note, translation first", () => {
	const markup = render([translated]);

	assert.match(
		markup,
		new RegExp(
			'<fieldset class="recommendation__versions">\\s*'
				+ '<legend class="recommendation__note">'
				+ "Translated from Dutch</legend>",
		),
	);
	const radio = new RegExp(
		'<input type="radio" name="([^"]*)" value="([^"]*)"( checked)?>'
			+ "\\s*([^<]*?)\\s*</label>",
		"g",
	);
	assert.deepEqual(
		[...markup.matchAll(radio)].map((match) => match.slice(1)),
		[
			["recommendation-second", "translation", " checked", "translation"],
			["recommendation-second", "original", undefined, "original"],
		],
	);
	assert.match(
		markup,
		new RegExp(
			'<blockquote class="recommendation__translation">\\s*'
				+ "<p>Translated\\.</p>\\s*</blockquote>\\s*"
				+ '<blockquote class="recommendation__original" lang="nl">\\s*'
				+ "<p>Origineel\\.</p>",
		),
	);
});

test("an untranslated quote in another language carries its lang", () => {
	const markup = render([{ ...translated, translation: undefined }]);

	assert.match(markup, /<blockquote class="recommendation__text" lang="nl">/);
	assert.doesNotMatch(markup, /<input/);
});

test("escapes the text", () => {
	const markup = render([
		{ id: "x", name: "<b>", role: "<i>", lang: "en", text: ["<u>"] },
	]);

	assert.match(markup, /&lt;b&gt;/);
	assert.match(markup, /&lt;i&gt;/);
	assert.match(markup, /&lt;u&gt;/);
});

test("renders nothing for no recommendations", () => {
	assert.equal(render([]), "");
});