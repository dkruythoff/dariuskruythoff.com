import { html } from "../lib/html.js";
import { availability } from "./availability.js";
import { infoRow } from "./info-row.js";

/**
 * The top of the home page: eyebrow, name, then the intro and availability
 * box at the name's width, and the info row.
 *
 * @param {import("../lib/types.ts").Hero} hero
 * @param {string} lang the language of the page the availability link goes to
 * @returns {import("../lib/html.js").Html}
 */
export const hero = (hero, lang) => {
	// Each part stays on one line, with the dot after it, so a narrow screen
	// breaks the eyebrow after a dot.
	const last = hero.eyebrow.length - 1;
	const eyebrow = hero.eyebrow
		.map((part, index) => (index < last ? `${part} ·` : part));

	return html`<div class="hero">
		<p class="hero__eyebrow">
			${eyebrow.map((part) => html`<span
				class="hero__eyebrow-part">${part}</span> `)}
		</p>
		<div class="hero__name-group">
			<h1 class="hero__name">${hero.name}</h1>
			<div class="hero__fit">
				<p class="hero__intro">${hero.intro}</p>
				${availability(hero.availability, lang)}
			</div>
		</div>
		${infoRow(hero.info)}
	</div>`;
};