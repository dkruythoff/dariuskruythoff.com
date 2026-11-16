import assert from "node:assert/strict";
import { test } from "node:test";
import site from "../content/en/site.json" with { type: "json" };
import { themeToggle } from "./theme-toggle.js";

const light = { label: "Light", name: "Switch to light theme" };
const dark = { label: "Dark", name: "Switch to dark theme" };

/** @param {{ light: typeof light, dark: typeof dark }} theme */
const render = (theme) => String(themeToggle({
	site: { ...site, header: { ...site.header, theme } },
}));

test("passes each theme's label from the site content", () => {
	const markup = render({
		light: { ...light, label: "Claro" },
		dark: { ...dark, label: "Oscuro" },
	});

	assert.match(markup, /\slight="Claro"/);
	assert.match(markup, /\sdark="Oscuro"/);
});

test("passes each theme's fuller name from the site content", () => {
	const markup = render({ light, dark });

	assert.match(markup, /\slight-name="Switch to light theme"/);
	assert.match(markup, /\sdark-name="Switch to dark theme"/);
});

test("renders nothing inside the element", () => {
	const markup = render({ light, dark });

	assert.match(markup, /^<theme-toggle[^>]*><\/theme-toggle>$/);
});

test("escapes the labels", () => {
	const markup = render({ light: { ...light, label: `"Light"` }, dark });

	assert.match(markup, /\slight="&quot;Light&quot;"/);
});