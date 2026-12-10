import { serverEvents } from "./sse.js";

const url = "https://api.openai.com/v1/responses";

/**
 * ChatGPT's models, through the Responses API with plain fetch.
 *
 * @type {import("../types.ts").Stream}
 */
export async function* stream({ model, system, input, maxTokens }) {
	const response = await fetch(url, {
		method: "POST",
		headers: {
			"content-type": "application/json",
			authorization: `Bearer ${process.env.OPENAI_API_KEY ?? ""}`,
		},
		body: JSON.stringify({
			model,
			instructions: system,
			input,
			max_output_tokens: maxTokens,
			reasoning: { effort: "medium" },
			stream: true,
		}),
	});
	if (!response.ok) {
		throw new Error(`OpenAI ${response.status}: ${await response.text()}`);
	}

	const usage = { input: 0, cached: 0, output: 0, stop: "" };
	for await (const { data } of serverEvents(response)) {
		const event = JSON.parse(data);
		if (event.type === "response.output_text.delta") {
			yield { text: event.delta };
		} else if (
			event.type === "response.completed"
			|| event.type === "response.incomplete"
		) {
			const done = event.response;
			usage.input = done.usage?.input_tokens ?? 0;
			usage.cached = done.usage?.input_tokens_details?.cached_tokens ?? 0;
			usage.output = done.usage?.output_tokens ?? 0;
			usage.stop = done.incomplete_details?.reason ?? done.status ?? "";
		} else if (event.type === "error" || event.type === "response.failed") {
			throw new Error(`OpenAI stream: ${data}`);
		}
	}
	yield { usage };
}