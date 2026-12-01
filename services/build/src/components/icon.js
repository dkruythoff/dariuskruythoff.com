import { readdir, readFile } from "node:fs/promises";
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

const folder = new URL("../icons/", import.meta.url);

/** The name of every icon: its file name without .svg. */
export const iconNames = (await readdir(folder))
	.filter((file) => file.endsWith(".svg"))
	.map((file) => file.slice(0, -".svg".length))
	.toSorted();

// Every icon's width and height: the last two numbers of its viewBox.
const sizes = new Map(await Promise.all(iconNames.map(async (name) => {
	const svg = await readFile(new URL(`${name}.svg`, folder), "utf8");
	const viewBox = svg.match(/\sviewBox="([^"]*)"/)?.[1] ?? "";
	const [width, height] = viewBox.trim().split(/[\s,]+/).slice(2)
		.map(Number);
	return /** @type {const} */ ([name, { width, height }]);
})));

/**
 * Stops the build on a name that has no file, so a typo can't ship as a blank
 * space.
 *
 * @param {string} name
 */
const check = (name) => {
	if (!iconNames.includes(name)) {
		throw new Error(`No icon "${name}": src/icons has no ${name}.svg`);
	}
};

/**
 * An icon's width and height, from its viewBox. For drawing it in its own
 * shape, like a logo, instead of in the square box of .icon.
 *
 * @param {string} name a file in src/icons, without .svg
 * @returns {{ width: number, height: number }}
 */
export const iconSize = (name) => {
	check(name);
	return /** @type {{ width: number, height: number }} */ (sizes.get(name));
};

/**
 * An icon from /sprites.svg in the text colour. The stylesheet sets its size;
 * the 16px in the attributes only keeps it small without the stylesheet,
 * where an svg would fill the width. Decorative: the text next to it says
 * what it means.
 *
 * @param {string} name a file in src/icons, without .svg
 * @returns {import("../lib/html.js").Html}
 */
export const icon = (name) => {
	check(name);

	return html`<svg class="icon" width="16" height="16" aria-hidden="true">
		<use href="/sprites.svg#${name}"></use>
	</svg>`;
};