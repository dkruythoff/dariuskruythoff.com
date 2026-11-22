import { readFile } from "node:fs/promises";
import { Html, html } from "../lib/html.js";
import { html as heroFlow } from "../vendor/hero-flow.mjs";

// The phone fade came as a demo page with the same SVG in both themes; its
// colours are --fl-* properties. The first SVG in the page is the drawing.
const narrowDemo = await readFile(
	new URL("../vendor/hero-narrow.html", import.meta.url),
	"utf8",
);
const narrowSvg = narrowDemo.match(/<svg[\s\S]*?<\/svg>/)?.[0];
if (narrowSvg === undefined) {
	throw new Error("src/vendor/hero-narrow.html has no <svg> in it");
}

/**
 * The illustration under the hero: designs cut into parts, a library, new
 * pages. Wide, it's the animation from the design's generator, which scales
 * with its column; narrow, a simpler fade. The figure measures itself and
 * shows one of them. The wide one's keyframes are in /hero-flow.css; the
 * fade's and the colours are in /hero-illustration.css. A page that shows it
 * loads both.
 *
 * @param {import("../lib/types.ts").HeroIllustration} illustration
 * @returns {import("../lib/html.js").Html}
 */
export const heroIllustration = ({ wide, narrow }) => {
	// The generator puts the description into its markup as is, so it gets
	// the escaped text.
	const label = String(html`${wide}`);

	return html`<figure class="hero-illustration">
		<div class="hero-illustration__wide">
			${new Html(heroFlow({ label }))}
		</div>
		<div class="hero-illustration__narrow" role="img" aria-label="${narrow}">
			${new Html(narrowSvg)}
		</div>
	</figure>`;
};