import { readdir } from "node:fs/promises";
import { html } from "../lib/html.js";

// Every icon is a file in src/icons; build.js puts them all in /sprites.svg.
// Where they come from:
// - dk-logo, pause, play: drawn for this site.
// - file-down, languages, map-pin, message-square, moon, sun: Lucide
//   (lucide.dev), ISC, moon also MIT from Feather. Their licence ships as
//   /sprites-LICENSE.
// - github, linkedin: Font Awesome Free brands (fontawesome.com), CC BY 4.0.
//   The comment inside each file is the attribution; keep it.
// - aon, dpg, epo, hema, klm, lvnl, nn, tudelft: client logos, from the
//   hectius sprites, made single-colour. planetx: traced from the old logo on
//   Planet X's YouTube page. Trademarks of their owners.

/** The name of every icon: its file name without .svg. */
export const iconNames = (await readdir(new URL("../icons/", import.meta.url)))
	.filter((file) => file.endsWith(".svg"))
	.map((file) => file.slice(0, -".svg".length))
	.toSorted();

/**
 * An icon from /sprites.svg in the text colour. The stylesheet sets its size.
 * Decorative: the text next to it says what it means.
 *
 * Stops the build on a name that has no file, so a typo can't ship as a blank
 * space.
 *
 * @param {string} name a file in src/icons, without .svg
 * @returns {import("../lib/html.js").Html}
 */
export const icon = (name) => {
	if (!iconNames.includes(name)) {
		throw new Error(`No icon "${name}": src/icons has no ${name}.svg`);
	}

	return html`<svg class="icon" aria-hidden="true">
		<use href="/sprites.svg#${name}"></use>
	</svg>`;
};