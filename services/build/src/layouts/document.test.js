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

test("gives the preview image of the page's language a full address", () => {
	const markup = String(
		htmlDocument({ lang: "es", title: "A", social }, html``),
	);

	assert.match(
		markup,
		/property="og:image"\s+content="https:\/\/example\.com\/es\/og-image\.png"/,
	);
});

test("links to each alternate with its language", () => {
	const markup = String(htmlDocument({
		lang: "en",
		title: "A",
		alternates: [
			{ hreflang: "en", href: "https://example.com/en/" },
			{ hreflang: "x-default", href: "https://example.com/en/" },
		],
	}, html``));

	assert.match(
		markup,
		/rel="alternate"\s+hreflang="en" href="https:\/\/example\.com\/en\/"/,
	);
	assert.match(markup, /hreflang="x-default"/);
});

test("has no alternates when given none", () => {
	const markup = String(htmlDocument({ lang: "en", title: "A" }, html``));

	assert.doesNotMatch(markup, /hreflang/);
});

test("loads the Umami tracker for the live domain only", () => {
	const markup = String(htmlDocument({ lang: "en", title: "A" }, html``));

	assert.match(markup, /<script defer src="https:\/\/stats\.sirv\.es\//);
	assert.match(markup, /data-website-id="[0-9a-f-]{36}"/);
	assert.match(markup, /data-domains="dariuskruythoff\.com"/);
});

test("counts visits without JavaScript with Umami's pixel", () => {
	const markup = String(htmlDocument({ lang: "en", title: "A" }, html``));

	assert.match(
		markup,
		/<noscript><img src="https:\/\/stats\.sirv\.es\/p\/[^"]+" alt=""/,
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