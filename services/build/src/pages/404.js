import { notFound } from "../components/not-found.js";
import { layout } from "../layouts/default.js";
import { html } from "../lib/html.js";

/** @typedef {import("../lib/types.ts").PageContext} PageContext */
/** @typedef {import("../lib/types.ts").NotFound} NotFound */

/**
 * The page the server shows for a missing address, one per language. Its
 * content takes the frame's free height and sits centred in it. No
 * description: a missing page has nothing to preview.
 *
 * @param {PageContext & { page: NotFound & { title: string } }} context
 * @returns {import("../lib/html.js").Html}
 */
export const render = (context) => layout(context, html`<main class="grow">
	${notFound(context.page)}
</main>`, { title: context.page.title, styles: ["/not-found.css"] });