import { html } from "../lib/html.js";

/**
 * The site's footer: the credit, the analytics note, and the copyright line
 * with a link to the styleguide.
 *
 * @param {object} options
 * @param {import("../lib/types.ts").PageContext["site"]} options.site
 * @param {number} options.year the year of the build
 * @returns {import("../lib/html.js").Html}
 */
export const footer = ({ site, year }) => html`<footer class="footer">
	<p class="footer__credit">${site.footer.credit}</p>
	<p class="footer__analytics">${site.footer.analytics}</p>
	<p class="footer__copyright">
		© ${year} ${site.name} ·
		<a href="/styleguide/">${site.footer.styleguide}</a>
	</p>
</footer>`;