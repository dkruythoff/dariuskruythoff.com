import assert from "node:assert/strict";
import { test } from "node:test";
import site from "../content/en/site.json" with { type: "json" };
import { footer } from "./footer.js";

test("puts the credit, the analytics and the copyright on lines of their own",
	() => {
		const markup = String(footer({ site, year: 2026 }));

		assert.match(markup, new RegExp(
			`<p class="footer__credit">${site.footer.credit}</p>\\s*`
				+ `<p class="footer__analytics">${site.footer.analytics}</p>\\s*`
				+ `<p class="footer__copyright">`,
		));
	});

test("ends the copyright line with the styleguide link", () => {
	const markup = String(footer({ site, year: 1999 }));

	assert.match(markup, new RegExp(
		`© 1999 ${site.name} ·\\s*`
			+ `<a href="/styleguide/">${site.footer.styleguide}</a>\\s*</p>`,
	));
});

test("escapes the text", () => {
	const markup = String(footer({
		site: {
			...site,
			name: "<b>",
			footer: { credit: "<i>", styleguide: "<u>", analytics: "<s>" },
		},
		year: 2026,
	}));

	assert.match(markup, /&lt;b&gt;/);
	assert.match(markup, /&lt;i&gt;/);
	assert.match(markup, /&lt;u&gt;/);
	assert.match(markup, /&lt;s&gt;/);
});