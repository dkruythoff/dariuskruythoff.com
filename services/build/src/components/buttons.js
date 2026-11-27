import { html } from "../lib/html.js";
import { icon } from "./icon.js";

/**
 * One link that looks like a button, its icon after the label.
 *
 * @param {import("../lib/types.ts").ButtonLink} link
 */
const button = ({ label, href, hiddenText, lang, icon: name, primary }) => {
	const variant = primary ? html` data-variant="primary"` : "";
	const language = lang ? html` lang="${lang}"` : "";
	const hidden = hiddenText
		? html`<span class="visually-hidden">${hiddenText}</span>`
		: "";
	return html`<li>
		<a class="button" href="${href}"${variant}${language}>
			${label}${hidden}${name ? icon(name) : ""}
		</a>
	</li>`;
};

/**
 * A list of links that look like buttons, side by side. Renders nothing for
 * no links.
 *
 * @param {import("../lib/types.ts").ButtonLink[]} links
 * @returns {import("../lib/html.js").Html}
 */
export const buttons = (links) => {
	if (links.length === 0) return html``;

	return html`<ul class="buttons">
		${links.map(button)}
	</ul>`;
};