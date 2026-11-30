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
 * @param {import("../lib/types.ts").PageOptions} [options]
 * @returns {import("../lib/html.js").Html}
 */
export const layout = (
	{ lang, site, current, translations, year, url },
	content,
	{ title = site.name, description, styles = [] } = {},
) =>
	htmlDocument({
		lang,
		title,
		styles,
		social: description ? { description, url } : undefined,
	}, html`<div
		class="page wrapper">
	${header({ lang, site, current, translations })}
	${content}
	${footer({ site, year })}
</div>`);