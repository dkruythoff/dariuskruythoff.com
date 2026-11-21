import { html } from "../lib/html.js";

/**
 * A list of tags, like the technologies of a project. Renders nothing for no
 * tags, so a project without them shows no empty list.
 *
 * @param {string[]} names
 * @returns {import("../lib/html.js").Html}
 */
export const tags = (names) => {
	if (names.length === 0) return html``;

	return html`<ul class="tags">
		${names.map((name) => html`<li class="tags__item">${name}</li>`)}
	</ul>`;
};