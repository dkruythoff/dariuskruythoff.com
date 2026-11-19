import assert from "node:assert/strict";
import { test } from "node:test";
import { sprite } from "./sprite.js";

const circle = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
	viewBox="0 0 24 24" fill="none" stroke="currentColor">
	<circle cx="12" cy="12" r="4"/>
</svg>`;

/**
 * @param {string} markup
 * @returns {string[]}
 */
const symbols = (markup) => markup.match(/<symbol[^>]*>/g) ?? [];

test("turns each file into a symbol named after the file", () => {
	const markup = sprite([
		{ file: "one.svg", svg: circle },
		{ file: "two.svg", svg: circle },
	]);

	assert.equal(symbols(markup).length, 2);
	assert.match(markup, /<symbol id="one"/);
	assert.match(markup, /<symbol id="two"/);
	assert.match(markup, /<circle cx="12" cy="12" r="4"\/>/);
});

test("keeps the viewBox and the drawing attributes", () => {
	const [symbol] = symbols(sprite([{ file: "one.svg", svg: circle }]));

	assert.match(symbol, /viewBox="0 0 24 24"/);
	assert.match(symbol, /fill="none"/);
	assert.match(symbol, /stroke="currentColor"/);
});

test("drops the size and the namespace", () => {
	const [symbol] = symbols(sprite([{ file: "one.svg", svg: circle }]));

	assert.doesNotMatch(symbol, /width=|height=|xmlns/);
});

test("keeps a comment inside the root", () => {
	// Font Awesome's licence comment is its attribution and has to ship.
	const svg = `<svg viewBox="0 0 24 24"><!--! Licence --><path/></svg>`;

	assert.match(
		sprite([{ file: "one.svg", svg }]),
		/<symbol id="one"[^>]*><!--! Licence --><path/,
	);
});

test("stops on a file that isn't .svg", () => {
	assert.throws(
		() => sprite([{ file: "notes.txt", svg: circle }]),
		/notes\.txt: not an \.svg file/,
	);
});

test("stops on a file without one root svg", () => {
	const nested = `<svg viewBox="0 0 24 24"><svg viewBox="0 0 1 1"/></svg>`;

	assert.throws(
		() => sprite([{ file: "two.svg", svg: `${circle}${circle}` }]),
		/two\.svg: needs exactly one root <svg>/,
	);
	assert.throws(
		() => sprite([{ file: "nested.svg", svg: nested }]),
		/nested\.svg: needs exactly one root <svg>/,
	);
	assert.throws(
		() => sprite([{ file: "none.svg", svg: `<path d="M0 0"/>` }]),
		/none\.svg: needs exactly one root <svg>/,
	);
});

test("stops on an svg without a viewBox", () => {
	const svg = `<svg width="24" height="24"><path d="M0 0"/></svg>`;

	assert.throws(
		() => sprite([{ file: "flat.svg", svg }]),
		/flat\.svg: has no viewBox/,
	);
});