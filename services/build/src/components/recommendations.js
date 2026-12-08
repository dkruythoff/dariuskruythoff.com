import { html } from "../lib/html.js";

/** @typedef {import("../lib/types.ts").Recommendation} Recommendation */
/** @typedef {import("../lib/types.ts").Recommendations} Recommendations */

/**
 * One version of a recommendation's text, a paragraph per string.
 *
 * @param {string[]} paragraphs
 * @param {string} className
 * @param {string} [lang] only when it isn't the page's language
 */
const quote = (paragraphs, className, lang) => {
	const language = lang ? html` lang="${lang}"` : "";
	return html`<blockquote class="${className}"${language}>
		${paragraphs.map((paragraph) => html`<p>${paragraph}</p>`)}
	</blockquote>`;
};

/**
 * One radio button of a translated quote's choice.
 *
 * @param {string} name the group's name
 * @param {"translation" | "original"} value
 * @param {string} label
 */
const version = (name, value, label) => {
	const checked = value === "translation" ? html` checked` : "";
	return html`<label class="recommendation__version">
		<input type="radio" name="${name}" value="${value}"${checked}>
		${label}
	</label>`;
};

/**
 * @param {Recommendation} item
 * @param {Pick<Recommendations, "translation" | "original">} labels
 * @param {string} lang the page's language
 */
const row = (item, labels, lang) => {
	const { id, name, role, lang: written, text, translation } = item;
	// Prefixed, so the group's name can't clash with any other on the page.
	const group = `recommendation-${id}`;
	const body = translation
		? html`<fieldset class="recommendation__versions">
			<legend class="recommendation__note">${translation.note}</legend>
			${version(group, "translation", labels.translation)}
			${version(group, "original", labels.original)}
		</fieldset>
		${quote(translation.text, "recommendation__translation")}
		${quote(text, "recommendation__original", written)}`
		: quote(text, "recommendation__text", written === lang ? "" : written);

	return html`<figure class="text-rows__row recommendation">
		<figcaption class="text-rows__title">
			${name}
			<span class="recommendation__role">${role}</span>
		</figcaption>
		<div class="text-rows__text recommendation__quote">${body}</div>
	</figure>`;
};

/**
 * Recommendations as stacked text rows: the writer and their role above the
 * quote. A quote written in another language shows its translation first;
 * two radio buttons, named by a note that says it's a translation, show the
 * original instead, without JavaScript: the stylesheet reads them. Renders
 * nothing for no recommendations.
 *
 * @param {Recommendations} recommendations
 * @param {string} lang the page's language
 * @returns {import("../lib/html.js").Html}
 */
export const recommendations = ({ items, ...labels }, lang) => {
	if (items.length === 0) return html``;

	return html`<div class="text-rows" data-variant="stacked">
		<div class="text-rows__layout">
			${items.map((item) => row(item, labels, lang))}
		</div>
	</div>`;
};