import assert from "node:assert/strict";
import { test } from "node:test";
import { buttons } from "./buttons.js";

test("renders one button per link, in order", () => {
	const markup = String(buttons([
		{ label: "One", href: "/one/" },
		{ label: "Two", href: "/two/" },
	]));

	assert.match(markup, /^<ul class="buttons">/);
	assert.deepEqual(
		[...markup.matchAll(/<a class="button" href="([^"]*)"/g)]
			.map(([, href]) => href),
		["/one/", "/two/"],
	);
});

test("marks only a primary link as the primary variant", () => {
	const markup = String(buttons([
		{ label: "One", href: "/one/", primary: true },
		{ label: "Two", href: "/two/" },
	]));

	assert.equal([...markup.matchAll(/data-variant="primary"/g)].length, 1);
	assert.match(markup, /href="\/one\/" data-variant="primary"/);
});

test("sets the label's language when given", () => {
	const markup = String(buttons([
		{ label: "Uno", href: "/uno/", lang: "es" },
	]));

	assert.match(markup, /<a class="button" href="\/uno\/" lang="es">/);
});

test("adds hidden text, then the icon, after the label", () => {
	const markup = String(buttons([
		{ label: "CV", href: "/cv.pdf", hiddenText: ", PDF", icon: "file-down" },
	]));

	assert.match(markup, /CV<span class="visually-hidden">, PDF<\/span><svg/);
	assert.match(markup, /#file-down"/);
});

test("escapes the labels", () => {
	const markup = String(buttons([{ label: "<b>", href: "/" }]));

	assert.match(markup, /&lt;b&gt;/);
});

test("renders nothing for no links", () => {
	assert.equal(String(buttons([])), "");
});