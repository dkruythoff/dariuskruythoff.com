import assert from "node:assert/strict";
import { test } from "node:test";
import { clientLogos } from "./client-logos.js";

/** @type {import("../lib/types.ts").ClientLogos} */
const example = {
	label: "Clients",
	logos: [
		{ icon: "aon", label: "Aon", height: 26 },
		{ icon: "hema", label: "HEMA", height: 36 },
	],
};

test("puts the label above a list of the logos, in order", () => {
	const markup = String(clientLogos(example));

	assert.match(
		markup,
		/^<div class="client-logos">\s*<p class="client-logos__label">Clients/,
	);
	assert.deepEqual(
		[...markup.matchAll(/<li><svg[^>]*>\s*<use href="\/sprites\.svg#(\w+)"/g)]
			.map(([, name]) => name),
		["aon", "hema"],
	);
});

test("draws each logo in its own shape, at its own height", () => {
	const markup = String(clientLogos(example));

	assert.match(markup, /viewBox="0 0 108 46" height="26"/);
});

test("names each logo like an image", () => {
	const markup = String(clientLogos(example));

	assert.match(markup, /role="img" aria-label="Aon"/);
	assert.match(markup, /role="img" aria-label="HEMA"/);
});

test("escapes the text", () => {
	const markup = String(clientLogos({
		label: "<b>",
		logos: [{ icon: "aon", label: "<i>", height: 26 }],
	}));

	assert.match(markup, /&lt;b&gt;/);
	assert.match(markup, /&lt;i&gt;/);
});

test("renders nothing for no logos", () => {
	assert.equal(String(clientLogos({ label: "Clients", logos: [] })), "");
});

test("stops on a logo that has no icon file", () => {
	assert.throws(
		() => clientLogos({
			label: "Clients",
			logos: [{ icon: "missing", label: "Missing", height: 20 }],
		}),
		/No icon "missing"/,
	);
});