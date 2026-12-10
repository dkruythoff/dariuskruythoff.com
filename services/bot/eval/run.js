// Runs every case through every model and writes each answer to its own
// file, to compare by reading. Costs money: each run calls both providers'
// APIs once per case and model.
//
//   node eval/run.js            every case
//   node eval/run.js jd- q-     only the cases whose names start with these
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { stream as anthropic } from "../src/providers/anthropic.js";
import { stream as openai } from "../src/providers/openai.js";
import { frame, promptVersion, systemPrompt } from "../src/prompt.js";

/** @type {{ stream: import("../src/types.ts").Stream, model: string }[]} */
const models = [
	{ stream: anthropic, model: "claude-opus-5-5" },
	{ stream: openai, model: "gpt-6.2-sol" },
];

// Room for thinking as well as the answer; the prompt keeps answers short.
const maxTokens = 8000;

const casesDir = new URL("cases/", import.meta.url);
const prefixes = process.argv.slice(2);
const cases = (await readdir(casesDir))
	.filter((name) => name.endsWith(".txt"))
	.filter((name) =>
		!prefixes.length || prefixes.some((prefix) => name.startsWith(prefix)))
	.sort();

const cv = await readFile(new URL("../cv/cv.en.md", import.meta.url), "utf8");
const system = systemPrompt(cv);

const stamp = new Date().toISOString().slice(0, 16).replace(":", "");
const resultsDir = new URL(`results/${stamp}/`, import.meta.url);
await mkdir(resultsDir, { recursive: true });

/**
 * One case through one model: the answer, and how long and how much it
 * took. A failure becomes the answer, so the run goes on.
 *
 * @param {(typeof models)[number]} entry
 * @param {string} input
 */
const ask = async ({ stream, model }, input) => {
	const started = performance.now();
	let firstText = 0;
	let answer = "";
	let usage;
	try {
		for await (const chunk of stream({
			model,
			system,
			input: frame(input, "en"),
			maxTokens,
		})) {
			if ("text" in chunk) {
				firstText ||= performance.now();
				answer += chunk.text;
			} else {
				usage = chunk.usage;
			}
		}
	} catch (error) {
		answer = `FAILED: ${error instanceof Error ? error.message : error}`;
	}
	const ms = (/** @type {number} */ time) => Math.round(time - started);
	const timing = firstText
		? `first text ${ms(firstText)} ms, done ${ms(performance.now())} ms`
		: `done ${ms(performance.now())} ms`;
	const tokens = usage
		? `tokens in ${usage.input} (cached ${usage.cached}), `
			+ `out ${usage.output}, stop ${usage.stop}`
		: "no usage";
	return `${model} · prompt v${promptVersion} · ${timing} · ${tokens}\n\n`
		+ `${answer}\n`;
};

for (const name of cases) {
	const input = await readFile(new URL(name, casesDir), "utf8");
	const base = name.replace(/\.txt$/, "");
	for (const entry of models) {
		const result = await ask(entry, input);
		await writeFile(new URL(`${base}.${entry.model}.md`, resultsDir), result);
		console.log(`${base} · ${entry.model}: ${result.split("\n")[0]}`);
	}
}
console.log(`\nResults in eval/results/${stamp}/`);