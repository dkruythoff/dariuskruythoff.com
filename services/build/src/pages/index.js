import { html } from "../lib/html.js";

/** The nav item shown as current on this page. */
export const current = "work";

/**
 * @param {object} context
 * @param {typeof import("../content/en/site.json")} context.site
 * @param {typeof import("../content/en/pages/index.json")} context.page
 * @returns {import("../lib/html.js").Html}
 */
export const render = ({ site, page }) => html`<main>
	<p>${page.eyebrow}</p>
	<h1>${site.name}</h1>
	<p>${page.intro}</p>
</main>`;