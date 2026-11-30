import { notFound } from "../components/not-found.js";
import { layout } from "../layouts/default.js";
import { html } from "../lib/html.js";

/** @typedef {import("../lib/types.ts").PageContext} PageContext */
/** @typedef {import("../lib/types.ts").NotFound} NotFound */

/**
 * The page the server shows for a missing address, one per language. Its
 * content takes the frame's free height and sits centred in it.
 *
 * @param {PageContext & { page: NotFound }} context
 * @returns {import("../lib/html.js").Html}
 */
export const render = (context) => layout(context, html`<main class="grow">
	${notFound(context.page)}
</main>`, ["/not-found.css"]);