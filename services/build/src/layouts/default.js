import { footer } from "../components/footer.js";
import { header } from "../components/header.js";
import { html } from "../lib/html.js";
import { htmlDocument } from "./document.js";

/**
 * This page in every language, sorted by language, with full addresses.
 * English doubles as x-default, the page for any other language, as in the
 * Caddyfile's redirect from the root.
 *
 * @param {Pick<import("../lib/types.ts").PageContext,
 *   "lang" | "url" | "translations">} context
 * @returns {import("../lib/types.ts").Alternate[]}
 */
export const alternates = ({ lang, url, translations }) => {
	const pages = [{ lang, path: new URL(url).pathname }, ...translations]
		.toSorted((a, b) => a.lang.localeCompare(b.lang))
		.map(({ lang, path }) => ({
			hreflang: lang,
			href: String(new URL(path, url)),
		}));
	const fallback = pages.find(({ hreflang }) => hreflang === "en");

	return fallback
		? [...pages, { hreflang: "x-default", href: fallback.href }]
		: pages;
};

/**
 * The site's page frame: the document, the page column, the header and the
 * footer. A page with a description is meant to be found: it gets link
 * preview tags and its alternates; a 404 gets neither.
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
		alternates: description
			? alternates({ lang, url, translations })
			: undefined,
	}, html`<div
		class="page wrapper">
	${header({ lang, site, current, translations })}
	${content}
	${footer({ site, year })}
</div>`);