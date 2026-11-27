import { footer } from "../components/footer.js";
import { header } from "../components/header.js";
import { html } from "../lib/html.js";
import { htmlDocument } from "./document.js";

/**
 * The site's page frame: the document, the page column, the header and the
 * footer.
 *
 * @param {import("../lib/types.ts").PageContext} context
 * @param {import("../lib/html.js").Html} content
 * @param {string[]} [styles] stylesheets this page needs on top of the site's
 * @returns {import("../lib/html.js").Html}
 */
export const layout = (
	{ lang, site, current, translations, year },
	content,
	styles = [],
) =>
	htmlDocument({ lang, title: site.name, styles }, html`<div
		class="page wrapper">
	${header({ lang, site, current, translations })}
	${content}
	${footer({ site, year })}
</div>`);