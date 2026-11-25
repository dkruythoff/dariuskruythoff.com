import { html } from "../lib/html.js";
import { iconSize } from "./icon.js";

/**
 * A logo from /sprites.svg in its own shape: the viewBox carries the file's
 * size, so the height alone sets the width. Named like an image, since the
 * logo is all there is to read.
 *
 * @param {import("../lib/types.ts").ClientLogo} logo
 * @returns {import("../lib/html.js").Html}
 */
const logo = ({ icon, label, height }) => {
	const size = iconSize(icon);

	return html`<svg class="client-logos__logo"
		viewBox="0 0 ${size.width} ${size.height}" height="${height}"
		role="img" aria-label="${label}">
		<use href="/sprites.svg#${icon}"></use>
	</svg>`;
};

/**
 * A label, then any number of client logos, centred and wrapping when space
 * runs out. Renders nothing for no logos.
 *
 * @param {import("../lib/types.ts").ClientLogos} clients
 * @returns {import("../lib/html.js").Html}
 */
export const clientLogos = ({ label, logos }) => {
	if (logos.length === 0) return html``;

	return html`<div class="client-logos">
		<p class="client-logos__label">${label}</p>
		<ul class="client-logos__list">
			${logos.map((entry) => html`<li>${logo(entry)}</li>`)}
		</ul>
	</div>`;
};