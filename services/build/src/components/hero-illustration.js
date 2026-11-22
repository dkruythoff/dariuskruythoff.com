import { Html, html } from "../lib/html.js";
import { html as heroFlow } from "../vendor/hero-flow.mjs";

/**
 * The illustration under the hero: designs cut into parts, a library, new
 * pages. Wide, it's the animation from the design's generator, which scales
 * with its column. Its keyframes are in /hero-flow.css, its colours in
 * styles.css.
 *
 * @param {import("../lib/types.ts").HeroIllustration} illustration
 * @returns {import("../lib/html.js").Html}
 */
export const heroIllustration = ({ wide }) => {
	// The generator puts the description into its markup as is, so it gets
	// the escaped text.
	const label = String(html`${wide}`);

	return html`<figure class="hero-illustration">
		${new Html(heroFlow({ label }))}
	</figure>`;
};