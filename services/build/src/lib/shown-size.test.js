import assert from "node:assert/strict";
import { test } from "node:test";
import { shownSize } from "./shown-size.js";

test("keeps the ratio at the given width", () => {
	assert.deepEqual(shownSize({ width: 1200, height: 600 }, 270), {
		width: 270,
		height: 135,
	});
});

test("rounds the height to whole pixels", () => {
	assert.deepEqual(shownSize({ width: 1280, height: 450 }, 494), {
		width: 494,
		height: 174,
	});
});