import { html } from "../lib/html.js";
import { shownSize } from "../lib/shown-size.js";
import { tags } from "./tags.js";

// The thumbnail's width at full page width: 35% of the content column.
const thumbWidth = 270;

/**
 * A screenshot as is, or a logo on its brand's tile. With an AVIF, browsers
 * that read it take that and the rest take src.
 *
 * @param {import("../lib/types.ts").Thumbnail} thumbnail
 * @returns {import("../lib/html.js").Html}
 */
const thumb = ({ src, alt, avif, logo, ...size }) => {
	const { width, height } = shownSize(size, thumbWidth);
	const img = html`<img src="${src}" alt="${alt}" width="${width}"
		height="${height}" loading="lazy" decoding="async">`;
	const picture = avif
		? html`<picture><source srcset="${avif}" type="image/avif">${img}</picture>`
		: img;

	return logo
		? html`<div class="work-row__thumb" data-variant="logo">${picture}</div>`
		: html`<div class="work-row__thumb">${picture}</div>`;
};

/**
 * A project in the work section's list: a thumbnail, then the years, title,
 * text and tags. Beside each other when the row is wide enough, the
 * thumbnail above the text when it isn't. An item of the work section
 * (work__item), like the featured work.
 *
 * @param {import("../lib/types.ts").WorkRow} row
 * @returns {import("../lib/html.js").Html}
 */
export const workRow = ({ years, title, text, tags: names, image }) =>
	html`<article class="work__item work-row">
		<div class="work-row__layout">
			${thumb(image)}
			<div class="work-row__body">
				<p class="work-row__years">${years}</p>
				<h3 class="work-row__title">${title}</h3>
				<p class="work-row__text">${text}</p>
				${tags(names)}
			</div>
		</div>
	</article>`;