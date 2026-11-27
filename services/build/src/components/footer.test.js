import assert from "node:assert/strict";
import { test } from "node:test";
import site from "../content/en/site.json" with { type: "json" };
import { footer } from "./footer.js";

test("puts the credit first, then the styleguide link", () => {
	const markup = String(footer({ site, year: 2026 }));

	assert.match(markup, new RegExp(
		`${site.footer.credit} ·\\s*`
			+ `<a href="/styleguide/">${site.footer.styleguide}</a>`,
	));
});

test("puts the given year and the name in the copyright line", () => {
	const markup = String(footer({ site, year: 1999 }));

	assert.ok(markup.includes(`© 1999 ${site.name}`));
});

test("escapes the text", () => {
	const markup = String(footer({
		site: {
			...site,
			name: "<b>",
			footer: { credit: "<i>", styleguide: "<u>" },
		},
		year: 2026,
	}));

	assert.match(markup, /&lt;b&gt;/);
	assert.match(markup, /&lt;i&gt;/);
	assert.match(markup, /&lt;u&gt;/);
});