import assert from "node:assert/strict";
import { test } from "node:test";
import { infoRow } from "./info-row.js";

/** @param {string} markup */
const entries = (markup) =>
	[...markup.matchAll(/<(a|span) class="info-row__entry"[^>]*>/g)]
		.map(([, tag]) => tag);

test("renders one item per fact, in order", () => {
	const markup = String(infoRow([
		{ icon: "map-pin", label: "Place" },
		{ icon: "github", label: "Code" },
	]));

	assert.match(markup, /^<ul class="info-row">/);
	assert.deepEqual(
		[...markup.matchAll(/<\/svg>([^<]*)</g)].map(([, label]) => label),
		["Place", "Code"],
	);
});

test("makes a link only of a fact with an href", () => {
	const markup = String(infoRow([
		{ icon: "map-pin", label: "Place" },
		{ icon: "github", label: "Code", href: "https://example.com/" },
	]));

	assert.deepEqual(entries(markup), ["span", "a"]);
	assert.match(markup, /<a class="info-row__entry" href="https:\/\/example/);
});

test("adds hidden text after the label for screen readers", () => {
	const markup = String(infoRow([
		{ icon: "file-down", label: "CV", hiddenText: ", PDF", href: "/cv.pdf" },
	]));

	assert.match(markup, /CV<span class="visually-hidden">, PDF<\/span>/);
});

test("escapes the labels", () => {
	const markup = String(infoRow([{ icon: "map-pin", label: "<b>" }]));

	assert.match(markup, /&lt;b&gt;/);
});

test("renders nothing for no facts", () => {
	assert.equal(String(infoRow([])), "");
});