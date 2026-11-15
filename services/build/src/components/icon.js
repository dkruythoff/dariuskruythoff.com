import { html } from "../lib/html.js";

// From Lucide (lucide.dev, ISC licence).
const shapes = {
	languages: html`<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/>
		<path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/>
		<path d="M14 18h6"/>`,
};

/**
 * A 16px line icon in the text colour. Decorative: the text next to it says
 * what it means.
 *
 * @param {keyof typeof shapes} name
 * @returns {import("../lib/html.js").Html}
 */
export const icon = (name) => html`<svg aria-hidden="true" width="16"
	height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
	stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
	${shapes[name]}
</svg>`;