import assert from "node:assert/strict";
import { test } from "node:test";
import { icon, iconNames } from "./icon.js";

test("knows the icons by their file names", () => {
	assert.ok(iconNames.includes("languages"));
	assert.ok(iconNames.every((name) => !name.endsWith(".svg")));
});

test("draws the named icon from the sprite, hidden from screen readers", () => {
	const markup = String(icon("languages"));

	assert.match(markup, /^<svg class="icon" aria-hidden="true">/);
	assert.match(markup, /<use href="\/sprites\.svg#languages"><\/use>/);
});

test("leaves the size to the stylesheet", () => {
	assert.doesNotMatch(String(icon("languages")), /width=|height=/);
});

test("stops on a name that has no icon file", () => {
	assert.throws(() => icon("missing"), /No icon "missing"/);
});