import assert from "node:assert/strict";
import { test } from "node:test";
import { html } from "../lib/html.js";
import { htmlDocument } from "./document.js";

const social = {
	description: "A description.",
	url: "https://example.com/en/",
};

test("puts the title in the document", () => {
	assert.match(
		String(htmlDocument({ lang: "en", title: "A title" }, html``)),
		/<title>A title<\/title>/,
	);
});

test("has no description or preview tags without social", () => {
	const markup = String(htmlDocument({ lang: "en", title: "A" }, html``));

	assert.doesNotMatch(markup, /name="description"|property="og:/);
});

test("describes the page and its link preview with social", () => {
	const markup = String(
		htmlDocument({ lang: "en", title: "A title", social }, html``),
	);

	assert.match(markup, /name="description" content="A description\."/);
	assert.match(markup, /property="og:title" content="A title"/);
	assert.match(
		markup,
		/property="og:url" content="https:\/\/example\.com\/en\/"/,
	);
	assert.match(markup, /name="twitter:card" content="summary_large_image"/);
});

test("gives the preview image an absolute address on the page's site", () => {
	const markup = String(
		htmlDocument({ lang: "en", title: "A", social }, html``),
	);

	assert.match(
		markup,
		/property="og:image" content="https:\/\/example\.com\/og-image\.png"/,
	);
});

test("escapes the description", () => {
	const markup = String(htmlDocument({
		lang: "en",
		title: "A",
		social: { ...social, description: "\"<b>\"" },
	}, html``));

	assert.match(markup, /content="&quot;&lt;b&gt;&quot;"/);
});