import assert from "node:assert/strict";
import { test } from "node:test";
import { heroIllustration } from "./hero-illustration.js";

const example = {
	wide: "A wide description",
	narrow: "A narrow description",
};

test("puts both animations in one figure", () => {
	const markup = String(heroIllustration(example));

	assert.match(markup, /^<figure class="hero-illustration">/);
	assert.match(
		markup,
		/class="hero-illustration__wide">\s*<div class="fl-wrap"/,
	);
	assert.match(markup, /class="hero-illustration__narrow"[^>]*>\s*<svg/);
});

test("describes each animation as one image", () => {
	const markup = String(heroIllustration(example));

	assert.match(markup, /role="img" aria-label="A wide description"/);
	assert.match(markup, /role="img" aria-label="A narrow description"/);
});

test("escapes the descriptions", () => {
	const markup = String(heroIllustration({ wide: '"><b>', narrow: "<i>" }));

	assert.match(markup, /aria-label="&quot;&gt;&lt;b&gt;"/);
	assert.match(markup, /aria-label="&lt;i&gt;"/);
});

test("takes one drawing from the phone fade's demo page", () => {
	const markup = String(heroIllustration(example));

	assert.equal(markup.match(/<svg/g)?.length, 1);
});

// Both came with a pause control of their own; the site has one for both
// animations.
test("has no pause control from the design's files", () => {
	assert.doesNotMatch(String(heroIllustration(example)), /<input/);
});