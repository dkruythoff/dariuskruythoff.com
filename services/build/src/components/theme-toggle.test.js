import assert from "node:assert/strict";
import { test } from "node:test";
import site from "../content/en/site.json" with { type: "json" };
import { themeToggle } from "./theme-toggle.js";

/** @param {{ light: string, dark: string }} theme */
const render = (theme) => String(themeToggle({
	site: { ...site, header: { ...site.header, theme } },
}));

test("passes each theme's label from the site content", () => {
	const markup = render({ light: "Claro", dark: "Oscuro" });

	assert.match(markup, /\slight="Claro"/);
	assert.match(markup, /\sdark="Oscuro"/);
});

test("renders nothing inside the element", () => {
	const markup = render({ light: "Light", dark: "Dark" });

	assert.match(markup, /^<theme-toggle[^>]*><\/theme-toggle>$/);
});

test("escapes the labels", () => {
	const markup = render({ light: `"Light"`, dark: "Dark" });

	assert.match(markup, /\slight="&quot;Light&quot;"/);
});