import { html } from "../lib/html.js";

/**
 * Any number of rows, each a title beside its text, under a line; the last
 * gets a line below it too. All titles share one column, so they line up
 * whatever their length. Renders nothing for no rows.
 *
 * @param {import("../lib/types.ts").TextRow[]} rows
 * @returns {import("../lib/html.js").Html}
 */
export const textRows = (rows) => {
	if (rows.length === 0) return html``;

	return html`<div class="text-rows">
		<div class="text-rows__layout">
			${rows.map(({ title, text }) => html`<div class="text-rows__row">
				<h3 class="text-rows__title">${title}</h3>
				<p class="text-rows__text">${text}</p>
			</div>`)}
		</div>
	</div>`;
};