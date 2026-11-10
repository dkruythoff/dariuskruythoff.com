import { html } from "../lib/html.js";

/**
 * Site header: the mark, then the main navigation.
 *
 * Links are full paths (/en/#work), because the header also appears on pages
 * other than the home page.
 *
 * @param {import("../lib/types.js").PageContext} context
 * @returns {import("../lib/html.js").Html}
 */
export const header = ({ lang, site, current }) => html`<header class="header">
	<a class="header__mark" href="/${lang}/" aria-label="${site.header.homeLabel}">
		<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32"><mask id="dk-mark-cut"><path d="M5.5 2H14A14 14 0 0 1 14 30H5.5Q4 30 4 28.5V3.5Q4 2 5.5 2Z" fill="#fff"/><path d="M25 0 4 16 25 32" fill="none" stroke="#000" stroke-width="5.25" stroke-miterlimit="10"/></mask><rect width="32" height="32" fill="currentColor" mask="url(#dk-mark-cut)"/></svg>
	</a>
	<nav class="header__nav" aria-label="${site.header.navLabel}">
		${site.header.nav.map(({ id, label }) => html`<a href="/${lang}/#${id}"${id === current ? html` aria-current="true"` : ""}>${label}</a>`)}
	</nav>
</header>`;