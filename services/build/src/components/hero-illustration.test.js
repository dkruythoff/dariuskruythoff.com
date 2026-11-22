import assert from "node:assert/strict";
import { test } from "node:test";
import { heroIllustration } from "./hero-illustration.js";

const example = {
	wide: "A wide description",
	narrow: "A narrow description",
	strip: "A strip description",
};

const markup = String(heroIllustration(example));

test("puts both animations in one figure", () => {
	assert.match(markup, /^<figure class="hero-illustration">/);
	assert.match(
		markup,
		/class="hero-illustration__wide">\s*<div class="fl-wrap"/,
	);
	assert.match(
		markup,
		/class="hero-illustration__fade" role="img"[^>]*>\s*<svg/,
	);
});

test("describes each animation and still as one image", () => {
	const labels = [...markup.matchAll(/role="img" aria-label="([^"]*)"/g)]
		.map(([, label]) => label);

	assert.deepEqual(labels, [
		"A wide description",
		"A wide description",
		"A narrow description",
		"A strip description",
	]);
});

test("escapes the descriptions", () => {
	const escaped = String(heroIllustration({
		wide: '"><b>',
		narrow: "<i>",
		strip: "<u>",
	}));

	assert.match(escaped, /aria-label="&quot;&gt;&lt;b&gt;"/);
	assert.match(escaped, /aria-label="&lt;i&gt;"/);
	assert.match(escaped, /aria-label="&lt;u&gt;"/);
});

test("takes one drawing from the phone fade's demo page", () => {
	const fade = markup.match(
		/class="hero-illustration__fade"[\s\S]*?<\/svg>\s*<\/div>/,
	)?.[0];

	assert.equal(fade?.match(/<svg/g)?.length, 1);
});

test("gives each still both themes, light first", () => {
	const schemes = [...markup.matchAll(/data-scheme="(\w+)"/g)]
		.map(([, scheme]) => scheme);

	assert.deepEqual(schemes, ["light", "dark", "light", "dark"]);
});

// Both came with a pause control of their own; the site has one for both
// animations.
test("has no pause control from the design's files", () => {
	assert.doesNotMatch(markup, /<input/);
});