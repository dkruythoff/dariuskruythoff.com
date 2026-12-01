import assert from "node:assert/strict";
import { test } from "node:test";
import { alternates } from "./default.js";

test("lists the page itself and each translation, by language", () => {
	const pages = alternates({
		lang: "es",
		url: "https://example.com/es/about/",
		translations: [{ lang: "en", label: "English", path: "/en/about/" }],
	});

	assert.deepEqual(pages.slice(0, 2), [
		{ hreflang: "en", href: "https://example.com/en/about/" },
		{ hreflang: "es", href: "https://example.com/es/about/" },
	]);
});

test("ends with English as x-default", () => {
	const pages = alternates({
		lang: "es",
		url: "https://example.com/es/",
		translations: [{ lang: "en", label: "English", path: "/en/" }],
	});

	assert.deepEqual(pages.at(-1), {
		hreflang: "x-default",
		href: "https://example.com/en/",
	});
});

test("has no x-default without an English page", () => {
	const pages = alternates({
		lang: "es",
		url: "https://example.com/es/",
		translations: [],
	});

	assert.deepEqual(pages, [
		{ hreflang: "es", href: "https://example.com/es/" },
	]);
});