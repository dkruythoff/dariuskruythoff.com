import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";

// Every language has the same content files and keys as English, so no page
// misses a string in one language. Arrays count by position: a missing work
// row or link fails too.
const reference = "en";
const root = import.meta.dirname;

const entries = await readdir(root, { withFileTypes: true });
const languages = entries
	.filter((entry) => entry.isDirectory() && entry.name !== reference)
	.map((entry) => entry.name);

/**
 * @param {string} lang
 * @returns {Promise<string[]>}
 */
const files = async (lang) => {
	const all = await readdir(join(root, lang), { recursive: true });
	return all.filter((file) => file.endsWith(".json")).sort();
};

/**
 * @param {string} lang
 * @param {string} file
 */
const readJson = async (lang, file) =>
	JSON.parse(await readFile(join(root, lang, file), "utf8"));

/**
 * Every key path in a value, with array positions: "work.rows.0.title".
 * @param {unknown} value
 * @param {string} [path]
 * @returns {string[]}
 */
const keys = (value, path = "") => {
	if (typeof value !== "object" || value === null) return [path];
	return Object.entries(value).flatMap(([key, child]) =>
		keys(child, path ? `${path}.${key}` : key),
	);
};

for (const lang of languages) {
	test(`${lang} has the same files as ${reference}`, async () => {
		assert.deepEqual(await files(lang), await files(reference));
	});

	test(`${lang} has the same keys as ${reference}`, async () => {
		for (const file of await files(reference)) {
			assert.deepEqual(
				keys(await readJson(lang, file)).sort(),
				keys(await readJson(reference, file)).sort(),
				file,
			);
		}
	});
}