import { readFile } from "node:fs/promises";
import { Html, html } from "../lib/html.js";
import { icon } from "./icon.js";
import { html as heroFlow } from "../vendor/hero-flow.mjs";

/** @param {string} file a file in src/vendor */
const vendorFile = (file) =>
	readFile(new URL(`../vendor/${file}`, import.meta.url), "utf8");

// The phone fade came as a demo page with the same SVG in both themes; its
// colours are --fl-* properties. The first SVG in the page is the drawing.
const narrowSvg = (await vendorFile("hero-narrow.html"))
	.match(/<svg[\s\S]*?<\/svg>/)?.[0];
if (narrowSvg === undefined) {
	throw new Error("src/vendor/hero-narrow.html has no <svg> in it");
}

// The stills for reduced motion came as one file per theme, colours fixed.
const stills = {
	wide: {
		light: await vendorFile("hero-still-light.svg"),
		dark: await vendorFile("hero-still-dark.svg"),
	},
	narrow: {
		light: await vendorFile("strip-light.svg"),
		dark: await vendorFile("strip-dark.svg"),
	},
};

/**
 * A still for reduced motion, in both themes; the stylesheet shows the one
 * for the current theme.
 *
 * @param {{ light: string, dark: string }} files
 * @param {string} label
 */
const still = ({ light, dark }, label) =>
	html`<div class="hero-illustration__still" role="img" aria-label="${label}">
		<div data-scheme="light">${new Html(light)}</div>
		<div data-scheme="dark">${new Html(dark)}</div>
	</div>`;

/**
 * The illustration under the hero: designs cut into parts, a library, new
 * pages. Wide, it's the animation from the design's generator, which scales
 * with its column; narrow, a simpler fade. Under reduced motion, a still in
 * place of each. The figure measures itself and shows one of them. The wide
 * one's keyframes are in /hero-flow.css; the rest is in
 * /hero-illustration.css. A page that shows it loads both.
 *
 * One switch pauses whichever animation shows, without JavaScript: the
 * stylesheet reads the checkbox. It's named after what it switches and is
 * on while the animation plays, so its name never changes: a screen reader
 * says on or off, and the icon shows what pressing it does.
 *
 * @param {import("../lib/types.ts").HeroIllustration} illustration
 * @returns {import("../lib/html.js").Html}
 */
export const heroIllustration = ({ wide, narrow, strip, pause }) => {
	// The generator puts the description into its markup as is, so it gets
	// the escaped text.
	const label = String(html`${wide}`);

	return html`<figure class="hero-illustration">
		<div class="hero-illustration__wide">
			${new Html(heroFlow({ label }))}
			${still(stills.wide, wide)}
		</div>
		<div class="hero-illustration__narrow">
			<div class="hero-illustration__fade" role="img" aria-label="${narrow}">
				${new Html(narrowSvg)}
			</div>
			${still(stills.narrow, strip)}
		</div>
		<label class="hero-illustration__pause">
			<input
				class="visually-hidden"
				type="checkbox"
				role="switch"
				checked
			>
			<span class="hero-illustration__pause-icon">${icon("pause")}</span>
			<span class="hero-illustration__play-icon">${icon("play")}</span>
			${pause}
		</label>
	</figure>`;
};