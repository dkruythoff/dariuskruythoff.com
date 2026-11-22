import { html } from "../lib/html.js";
import { icon } from "./icon.js";

/**
 * A row of facts, each with an icon, that wraps when space runs out. A fact
 * with an href is a link. Renders nothing for no facts.
 *
 * @param {import("../lib/types.ts").InfoItem[]} items
 * @returns {import("../lib/html.js").Html}
 */
export const infoRow = (items) => {
	if (items.length === 0) return html``;

	return html`<ul class="info-row">
		${items.map(({ icon: name, label, href, hiddenText }) => {
			const hidden = hiddenText
				? html`<span class="visually-hidden">${hiddenText}</span>`
				: "";
			const content = html`${icon(name)}${label}${hidden}`;
			const entry = href
				? html`<a class="info-row__entry" href="${href}">${content}</a>`
				: html`<span class="info-row__entry">${content}</span>`;
			return html`<li>${entry}</li>`;
		})}
	</ul>`;
};