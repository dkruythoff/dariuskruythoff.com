import { buttons } from "../components/buttons.js";
import { clientLogos } from "../components/client-logos.js";
import { featuredWork } from "../components/featured-work.js";
import { hero } from "../components/hero.js";
import { heroIllustration } from "../components/hero-illustration.js";
import { textRows } from "../components/text-rows.js";
import { workRow } from "../components/work-row.js";
import { layout } from "../layouts/default.js";
import { html } from "../lib/html.js";

/** @typedef {import("../lib/types.ts").PageContext} PageContext */
/** @typedef {typeof import("../content/en/pages/index.json")} IndexContent */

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