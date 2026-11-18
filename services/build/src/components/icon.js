import { readdir } from "node:fs/promises";
import { html } from "../lib/html.js";

// Every icon is a file in src/icons; build.js puts them all in /sprites.svg.
// The site's logo is one too. The other icons so far are from Lucide
// (lucide.dev, ISC licence).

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