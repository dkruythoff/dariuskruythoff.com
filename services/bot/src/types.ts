/** One server-sent event: its name and its data, lines joined. */
export interface ServerEvent {
	event: string;
	data: string;
}

/** What a provider sends to answer: the visitor's input, framed. */
export interface Request {
	model: string;
	/** The instructions, with the CV; the same for every request. */
	system: string;
	/** The visitor's input, framed by `frame()` in prompt.js. */
	input: string;
	/** Room for the answer, and for thinking where the model thinks. */
	maxTokens: number;
}

/** Tokens a request used, as the provider counts them. */
export interface Usage {
	input: number;
	/** Input tokens read from the provider's cache, part of `input`. */
	cached: number;
	output: number;
	/** Why the answer ended, in the provider's words. */
	stop: string;
}

/** A provider's stream: pieces of the answer, then the usage once. */
export type Chunk = { text: string } | { usage: Usage };

/** One provider behind the same function. */
export type Stream = (request: Request) => AsyncGenerator<Chunk>;