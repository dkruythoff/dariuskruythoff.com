import { html } from "../lib/html.js";
import { icon } from "./icon.js";
import { themeToggle } from "./theme-toggle.js";

/**
 * Site header: the mark, the main navigation, then the language links and the
 * theme toggle on the right.
 *
 * The header is a size container, so the layout sits on an inner element:
 * a container query can't restyle the container itself.
 *
 * Links are full paths (/en/#work), because the header also appears on pages
 * other than the home page. There's one language link per translation of the
 * page, each to the same page in that language.
 *
 * @param {import("../lib/types.ts").PageContext} context
 * @returns {import("../lib/html.js").Html}
 */
export const header = ({
	lang,
	site,
	current,
	translations,
}) => html`<header class="header">
	<div class="header__layout">
		<a class="header__mark" href="/${lang}/"
			aria-label="${site.header.homeLabel}">
			<svg aria-hidden="true" width="40" height="40" viewBox="0 0 32 32">
				<path fill="currentColor" d="M4 12.7V3.5Q4 2 5.5 2H14A14 14 0 0 1 17.47 2.437ZM4 19.3L17.47 29.563A14 14 0 0 1 14 30H5.5Q4 30 4 28.5ZM8.331 16L22.714 5.042A14 14 0 0 1 22.714 26.958Z"/>
			</svg>
		</a>
		<nav class="header__nav" aria-label="${site.header.navLabel}">
			${site.header.nav.map(({ id, label }) => {
				const ariaCurrent = id === current ? html` aria-current="true"` : "";
				return html`<a href="/${lang}/#${id}"${ariaCurrent}>${label}</a>`;
			})}
		</nav>
		<div class="header__tools">
			${translations.map((translation) => html`<a
				href="${translation.path}"
				hreflang="${translation.lang}"
				lang="${translation.lang}">
				${icon("languages")}${translation.label}
			</a>`)}
			${themeToggle({ site })}
		</div>
	</div>
</header>`;