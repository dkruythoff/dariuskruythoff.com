import assert from "node:assert/strict";
import { test } from "node:test";
import { html } from "./html.js";

test("escapes interpolated text", () => {
	assert.equal(
		String(html`<p>${`<a href="#">Tom & Jerry's</a>`}</p>`),
		"<p>&lt;a href=&quot;#&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;</p>",
	);
});

test("keeps nested templates as markup", () => {
	assert.equal(
		String(html`<ul>${html`<li>One</li>`}</ul>`),
		"<ul><li>One</li></ul>",
	);
});

test("joins arrays, escaping each item", () => {
	const items = ["a", "<b>"].map((item) => html`<li>${item}</li>`);
	assert.equal(
		String(html`<ul>${items}</ul>`),
		"<ul><li>a</li><li>&lt;b&gt;</li></ul>",
	);
});

test("renders nothing for empty values, but keeps zero", () => {
	assert.equal(String(html`${null}${undefined}${false}${0}`), "0");
});