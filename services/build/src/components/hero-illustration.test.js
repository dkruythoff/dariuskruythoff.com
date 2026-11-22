import assert from "node:assert/strict";
import { test } from "node:test";
import { heroIllustration } from "./hero-illustration.js";

const example = { wide: "An example description" };

test("wraps the animation in a figure", () => {
	assert.match(
		String(heroIllustration(example)),
		/^<figure class="hero-illustration">\s*<div class="fl-wrap">/,
	);
});

test("describes the animation as one image", () => {
	assert.match(
		String(heroIllustration(example)),
		/role="img" aria-label="An example description"/,
	);
});

test("escapes the description", () => {
	const markup = String(heroIllustration({ wide: '"><b>' }));

	assert.match(markup, /aria-label="&quot;&gt;&lt;b&gt;"/);
});

// The generator came with a pause control of its own; the site has one for
// both animations.
test("has no pause control of the generator's", () => {
	assert.doesNotMatch(String(heroIllustration(example)), /<input/);
});