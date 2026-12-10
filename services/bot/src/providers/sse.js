/**
 * Reads one block of server-sent events: its `event:` name and its `data:`
 * lines. A block without data is skipped, like a comment or a keep-alive.
 *
 * @param {string} block
 * @returns {import("../types.ts").ServerEvent | undefined}
 */
export const parseBlock = (block) => {
	let event = "message";
	const data = [];
	for (const line of block.split("\n")) {
		if (line.startsWith("event:")) event = line.slice(6).trim();
		else if (line.startsWith("data:")) data.push(line.slice(5).trimStart());
	}
	return data.length ? { event, data: data.join("\n") } : undefined;
};

/**
 * The server-sent events of a streamed response, one at a time as they
 * arrive. Blocks end at an empty line.
 *
 * @param {Response} response
 * @returns {AsyncGenerator<import("../types.ts").ServerEvent>}
 */
export async function* serverEvents(response) {
	if (!response.body) return;
	let buffer = "";
	const text = response.body.pipeThrough(new TextDecoderStream());
	for await (const chunk of text) {
		buffer += chunk.replaceAll("\r\n", "\n");
		let end;
		while ((end = buffer.indexOf("\n\n")) !== -1) {
			const event = parseBlock(buffer.slice(0, end));
			buffer = buffer.slice(end + 2);
			if (event) yield event;
		}
	}
	const last = parseBlock(buffer);
	if (last) yield last;
}