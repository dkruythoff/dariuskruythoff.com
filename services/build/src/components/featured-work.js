import { html } from "../lib/html.js";
import { shownSize } from "../lib/shown-size.js";
import { icon } from "./icon.js";
import { tags } from "./tags.js";

// A screenshot's width at full page width: 64% of the content column.
const shotWidth = 494;

/**
 * @param {import("../lib/types.ts").Image} image
 * @returns {import("../lib/html.js").Html}
 */
const shot = ({ src, alt, ...size }) => {
	const { width, height } = shownSize(size, shotWidth);
	return html`<img class="featured-work__shot" src="${src}" alt="${alt}"
		width="${width}" height="${height}" loading="lazy" decoding="async">`;
};

/**
 * The one project shown large: two screenshots overlapping, Storybook at the
 * top left and the app in front of it at the bottom right, then the text.
 * The screenshots are the design as it is, not a gallery: always these two.
 * An item of the work section (work__item), like the work rows.
 *
 * @param {import("../lib/types.ts").FeaturedWork} featured
 * @returns {import("../lib/html.js").Html}
 */
export const featuredWork = ({
	meta,
	title,
	text,
	tags: names,
	link,
	storybook,
	app,
}) => html`<article class="work__item featured-work">
	<div class="featured-work__shots">${shot(storybook)}${shot(app)}</div>
	<p class="featured-work__meta">${meta}</p>
	<h3 class="featured-work__title">${title}</h3>
	<p class="featured-work__text">${text}</p>
	${tags(names)}
	<a class="featured-work__link" href="${link.href}">
		${icon("github")}${link.label}
	</a>
</article>`;