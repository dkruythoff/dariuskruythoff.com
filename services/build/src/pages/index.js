import { layout } from "../layouts/default.js";
import { html } from "../lib/html.js";

/** The nav item shown as current on this page. */
export const current = "work";

/** @typedef {import("../lib/types.js").PageContext} PageContext */
/** @typedef {typeof import("../content/en/pages/index.json")} IndexContent */

/**
 * @param {PageContext & { page: IndexContent }} context
 * @returns {import("../lib/html.js").Html}
 */
export const render = (context) => layout(context, html`<main>
	<p>${context.page.eyebrow}</p>
	<h1>${context.site.name}</h1>
	<p>${context.page.intro}</p>
</main>`);