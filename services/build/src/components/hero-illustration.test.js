import assert from "node:assert/strict";
import { test } from "node:test";
import { heroIllustration } from "./hero-illustration.js";

const example = {
	wide: "A wide description",
	narrow: "A narrow description",
	strip: "A strip description",
	pause: "A pause label",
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
		pause: "<s>",
	}));

	assert.match(escaped, /aria-label="&quot;&gt;&lt;b&gt;"/);
	assert.match(escaped, /aria-label="&lt;i&gt;"/);
	assert.match(escaped, /aria-label="&lt;u&gt;"/);
	assert.match(escaped, /&lt;s&gt;\s*<\/label>/);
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

// Both of the design's files came with a pause control of their own; the
// site has one for both animations.
test("has one pause control, a switch that starts on", () => {
	const inputs = markup.match(/<input[^>]*>/g) ?? [];

	assert.equal(inputs.length, 1);
	assert.match(inputs[0], /type="checkbox"\s+role="switch"\s+checked/);
});

// The label names the switch after what it switches; the name stays, only
// the icon changes.
test("labels the switch with its text, after both icons", () => {
	const label = markup.match(
		/<label class="hero-illustration__pause">[\s\S]*<\/label>/,
	)?.[0] ?? "";

	assert.match(label, /^<label[^>]*>\s*<input/);
	assert.match(label, /#pause[\s\S]*#play/);
	assert.match(label, /A pause label\s*<\/label>$/);
});