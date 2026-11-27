import { html } from "../lib/html.js";

/**
 * The site's footer: the credit with a link to the styleguide, and the
 * copyright line.
 *
 * @param {object} options
 * @param {import("../lib/types.ts").PageContext["site"]} options.site
 * @param {number} options.year the year of the build
 * @returns {import("../lib/html.js").Html}
 */
export const footer = ({ site, year }) => html`<footer class="footer">
	<p class="footer__credit">
		${site.footer.credit} ·
		<a href="/styleguide/">${site.footer.styleguide}</a>
	</p>
	<p class="footer__copyright">© ${year} ${site.name}</p>
</footer>`;