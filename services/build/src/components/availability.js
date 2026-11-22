import { html } from "../lib/html.js";

/**
 * Whether the site's owner can be hired, with a link on its own line to a
 * section of the home page. The link is a full path (/en/#contact), so the
 * box works on any page.
 *
 * @param {import("../lib/types.ts").Availability} availability
 * @param {string} lang the language of the page the link goes to
 * @returns {import("../lib/html.js").Html}
 */
export const availability = ({ status, text, link }, lang) =>
	html`<p class="availability">
		<strong>${status}</strong> ${text}
		<a class="availability__link" href="/${lang}/#${link.section}">
			${link.label}
		</a>
	</p>`;