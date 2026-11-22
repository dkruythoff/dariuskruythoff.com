import assert from "node:assert/strict";
import { test } from "node:test";
import { availability } from "./availability.js";

const example = {
	status: "Available",
	text: "for work",
	link: { label: "Get in touch", section: "contact" },
};

test("puts the status in bold before the text", () => {
	assert.match(
		String(availability(example, "en")),
		/<strong>Available<\/strong> for work/,
	);
});

test("links to the section on the home page in the given language", () => {
	assert.match(
		String(availability(example, "es")),
		/<a class="availability__link" href="\/es\/#contact">\s*Get in touch/,
	);
});

test("escapes the text", () => {
	const markup = String(availability({ ...example, text: "<b>" }, "en"));

	assert.match(markup, /&lt;b&gt;/);
});