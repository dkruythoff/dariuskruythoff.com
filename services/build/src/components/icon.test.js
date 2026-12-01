import assert from "node:assert/strict";
import { test } from "node:test";
import { icon, iconNames, iconSize } from "./icon.js";

test("knows the icons by their file names", () => {
	assert.ok(iconNames.includes("languages"));
	assert.ok(iconNames.every((name) => !name.endsWith(".svg")));
});

test("draws the named icon from the sprite, hidden from screen readers", () => {
	const markup = String(icon("languages"));

	assert.match(markup, /^<svg class="icon"[^>]* aria-hidden="true">/);
	assert.match(markup, /<use href="\/sprites\.svg#languages"><\/use>/);
});

test("is text-sized until the stylesheet sets its size", () => {
	assert.match(String(icon("languages")), /width="16" height="16"/);
});

test("stops on a name that has no icon file", () => {
	assert.throws(() => icon("missing"), /No icon "missing"/);
	assert.throws(() => iconSize("missing"), /No icon "missing"/);
});

test("knows an icon's size from its viewBox, whatever its origin", () => {
	assert.deepEqual(iconSize("aon"), { width: 108, height: 46 });
	assert.deepEqual(iconSize("nn"), { width: 1487, height: 1517 });
});