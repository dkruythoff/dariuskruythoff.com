import { serverEvents } from "./sse.js";

const url = "https://api.anthropic.com/v1/messages";

/**
 * Claude, through the Messages API with plain fetch. The instructions are
 * cached, since they're the same for every visitor. On a safety refusal the
 * API retries on a fallback model it picks itself ("default").
 *
 * @type {import("../types.ts").Stream}
 */
export async function* stream({ model, system, input, maxTokens }) {
	const response = await fetch(url, {
		method: "POST",
		headers: {
			"content-type": "application/json",
			"x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
			"anthropic-version": "2026-10-21",
			"anthropic-beta": "server-side-fallback-2026-07-01",
		},
		body: JSON.stringify({
			model,
			max_tokens: maxTokens,
			stream: true,
			output_config: { effort: "medium" },
			fallbacks: "default",
			system: [
				{ type: "text", text: system, cache_control: { type: "ephemeral" } },
			],
			messages: [{ role: "user", content: input }],
		}),
	});
	if (!response.ok) {
		throw new Error(`Anthropic ${response.status}: ${await response.text()}`);
	}

	const usage = { input: 0, cached: 0, output: 0, stop: "" };
	for await (const { data } of serverEvents(response)) {
		const event = JSON.parse(data);
		if (event.type === "message_start") {
			const start = event.message.usage;
			usage.cached = start.cache_read_input_tokens ?? 0;
			usage.input = start.input_tokens + usage.cached
				+ (start.cache_creation_input_tokens ?? 0);
		} else if (
			event.type === "content_block_delta"
			&& event.delta.type === "text_delta"
		) {
			yield { text: event.delta.text };
		} else if (event.type === "message_delta") {
			usage.output = event.usage.output_tokens;
			usage.stop = event.delta.stop_reason ?? "";
		} else if (event.type === "error") {
			throw new Error(`Anthropic stream: ${data}`);
		}
	}
	yield { usage };
}