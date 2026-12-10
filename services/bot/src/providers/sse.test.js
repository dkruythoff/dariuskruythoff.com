import assert from "node:assert/strict";
import { test } from "node:test";
import { parseBlock, serverEvents } from "./sse.js";

/** @param {AsyncIterable<unknown>} iterable */
const collect = async (iterable) => {
	const items = [];
	for await (const item of iterable) items.push(item);
	return items;
};

test("reads the event name and the data", () => {
	assert.deepEqual(
		parseBlock("event: delta\ndata: {\"a\":1}"),
		{ event: "delta", data: "{\"a\":1}" },
	);
});

test("joins data lines and names an unnamed event message", () => {
	assert.deepEqual(
		parseBlock("data: one\ndata: two"),
		{ event: "message", data: "one\ntwo" },
	);
});

test("skips a block without data", () => {
	assert.equal(parseBlock(": keep-alive"), undefined);
});

test("yields each event of a response in order", async () => {
	const response = new Response(
		"event: a\ndata: 1\n\nevent: b\r\ndata: 2\r\n\r\ndata: 3",
	);

	assert.deepEqual(await collect(serverEvents(response)), [
		{ event: "a", data: "1" },
		{ event: "b", data: "2" },
		{ event: "message", data: "3" },
	]);
});

test("puts an event split over chunks back together", async () => {
	const encoder = new TextEncoder();
	const body = new ReadableStream({
		start(controller) {
			controller.enqueue(encoder.encode("event: a\nda"));
			controller.enqueue(encoder.encode("ta: 1\n\n"));
			controller.close();
		},
	});

	assert.deepEqual(await collect(serverEvents(new Response(body))), [
		{ event: "a", data: "1" },
	]);
});