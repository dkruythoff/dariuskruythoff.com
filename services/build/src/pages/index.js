import { readFile } from "node:fs/promises";
import { buttons } from "../components/buttons.js";
import { clientLogos } from "../components/client-logos.js";
import { featuredWork } from "../components/featured-work.js";
import { hero } from "../components/hero.js";
import { heroIllustration } from "../components/hero-illustration.js";
import { recommendations } from "../components/recommendations.js";
import { textRows } from "../components/text-rows.js";
import { workRow } from "../components/work-row.js";
import { layout } from "../layouts/default.js";
import { html } from "../lib/html.js";

/** @typedef {import("../lib/types.ts").PageContext} PageContext */
/** @typedef {typeof import("../content/en/pages/index.json")} IndexContent */

// The recommendations as written, with their translations: the same in
// every language, so they sit in src/content itself.
/** @type {import("../lib/types.ts").RecommendationSource[]} */
const sources = JSON.parse(await readFile(
	new URL("../content/recommendations.json", import.meta.url),
	"utf8",
));

/**
 * Each recommendation with this page's role and, when it was written in
 * another language, the translation and the note that says so. Stops the
 * build when the page's content misses a role or a note.
 *
 * @param {IndexContent["recommendations"]} content
 * @param {string} lang the page's language
 * @returns {import("../lib/types.ts").Recommendation[]}
 */
const recommendationItems = (content, lang) => {
	/** @type {Record<string, string>} */
	const roles = content.roles;
	/** @type {Record<string, string>} */
	const notes = content.translatedFrom;

	return sources.map(({ id, name, lang: written, text, translated }) => {
		const role = roles[id];
		if (role === undefined) {
			throw new Error(`No role for recommendation "${id}" in ${lang}`);
		}
		const translation = translated[lang];
		if (written === lang || translation === undefined) {
			return { id, name, role, lang: written, text };
		}
		const note = notes[written];
		if (note === undefined) {
			throw new Error(`No "translated from ${written}" note in ${lang}`);
		}
		return {
			id,
			name,
			role,
			lang: written,
			text,
			translation: { note, text: translation },
		};
	});
};

/**
 * @param {PageContext & { page: IndexContent }} context
 * @returns {import("../lib/html.js").Html}
 */
export const render = (context) => {
	const { lang, site, page } = context;
	const { eyebrow, intro, availability, info } = page;

	return layout(context, html`<main>
		${hero({ eyebrow, name: site.name, intro, availability, info }, lang)}
		${heroIllustration(page.illustration)}
		<section id="work" class="work" aria-labelledby="work-heading">
			<h2 id="work-heading" class="section-heading motif">
				${page.work.heading}
			</h2>
			${featuredWork(page.work.featured)}
			${page.work.rows.map(workRow)}
			${clientLogos(page.work.clients)}
		</section>
		<section id="services" class="services" aria-labelledby="services-heading">
			<h2 id="services-heading" class="section-heading motif">
				${page.services.heading}
			</h2>
			${textRows(page.services.rows)}
		</section>
		<section id="approach" class="approach" aria-labelledby="approach-heading">
			<h2 id="approach-heading" class="section-heading motif">
				${page.approach.heading}
			</h2>
			<p class="statement">${page.approach.statement}</p>
			${textRows(page.approach.rows)}
		</section>
		<section
			id="recommendations"
			class="recommendations"
			aria-labelledby="recommendations-heading"
		>
			<h2 id="recommendations-heading" class="section-heading motif">
				${page.recommendations.heading}
			</h2>
			${recommendations({
				translation: page.recommendations.translation,
				original: page.recommendations.original,
				items: recommendationItems(page.recommendations, lang),
			}, lang)}
		</section>
		<section id="contact" class="contact" aria-labelledby="contact-heading">
			<h2 id="contact-heading" class="section-heading motif">
				${page.contact.heading}
			</h2>
			<p class="statement" data-variant="large">${page.contact.statement}</p>
			<div class="contact__actions">
				${buttons([page.contact.email])}
				${buttons(page.contact.cvs)}
			</div>
		</section>
	</main>`, {
		title: page.title,
		description: page.description,
		styles: ["/hero-flow.css", "/hero-illustration.css"],
	});
};