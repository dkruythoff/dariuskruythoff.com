import { html } from "../lib/html.js";
import { icon } from "./icon.js";
import { themeToggle } from "./theme-toggle.js";

/**
 * Site header: the logo, the main navigation, then the language links and the
 * theme toggle on the right.
 *
 * The header is a size container, so the layout sits on an inner element:
 * a container query can't restyle the container itself.
 *
 * Links are full paths (/en/#work), because the header also appears on pages
 * other than the home page. There's one language link per translation of the
 * page, each to the same page in that language. Each carries the language's
 * code (NL) and its name (Nederlands); the CSS shows the code when the header
 * is narrow, the name when it's wide. The code stays in the accessible name,
 * so "click NL" works for voice control.
 *
 * @param {Pick<
 *   import("../lib/types.ts").PageContext,
 *   "lang" | "site" | "current" | "translations"
 * >} context
 * @returns {import("../lib/html.js").Html}
 */
export const header = ({
	lang,
	site,
	current,
	translations,
}) => html`<header class="header">
	<div class="header__layout">
		<a class="header__logo" href="/${lang}/"
			aria-label="${site.header.homeLabel}">
			${icon("dk-logo")}
		</a>
		<nav class="header__nav" aria-label="${site.header.navLabel}">
			${site.header.nav.map(({ id, label }) => {
				const marked = id === current
					? html` class="motif" aria-current="true"`
					: "";
				return html`<a href="/${lang}/#${id}"${marked}>${label}</a>`;
			})}
		</nav>
		<div class="header__tools">
			${translations.map((translation) => html`<a
				href="${translation.path}"
				hreflang="${translation.lang}"
				lang="${translation.lang}">
				${icon("languages")}<span class="header__language-code">${
					translation.lang.toUpperCase()
				}</span> <span class="header__language-name">${
					translation.label
				}</span>
			</a>`)}
			${themeToggle({ site })}
		</div>
	</div>
</header>`;