import { html } from "../lib/html.js";
import { buttons } from "./buttons.js";

// From the design (reference/prototype-home.dc.html, the 404): two of the
// hero's pages and an empty frame where this page should be. Labels stay
// English in every language, like the hero's, as decoration. Theme colours
// come from not-found.css; the blocks inside keep the design's fixed ones.
const illustration = html`<svg class="not-found__illustration"
	aria-hidden="true" viewBox="0 0 372 152">
	<text class="not-found__label" x="0" y="12">PAGE 1</text>
	<rect class="not-found__page" x="0" y="24" width="108" height="126"/>
	<rect x="4.8" y="28.8" width="98.4" height="8.4" fill="#6A7084"/>
	<rect x="4.8" y="40.8" width="60" height="42" fill="#9AA1B2"/>
	<rect x="68.4" y="40.8" width="34.8" height="42" fill="#7F8FB0"/>
	<rect x="8.4" y="73.2" width="24" height="6" fill="#B3EACA"/>
	<rect x="4.8" y="86.4" width="30" height="38.4" fill="#C3C8D2"/>
	<rect x="39" y="86.4" width="30" height="38.4" fill="#C3C8D2"/>
	<rect x="73.2" y="86.4" width="30" height="38.4" fill="#C3C8D2"/>
	<rect x="4.8" y="129.6" width="98.4" height="15.6" fill="#565C6E"/>
	<text class="not-found__label" x="132" y="12">PAGE 2</text>
	<rect class="not-found__page" x="132" y="24" width="108" height="108"/>
	<rect x="136.8" y="28.8" width="98.4" height="8.4" fill="#6A7084"/>
	<rect x="136.8" y="40.8" width="98.4" height="8.4" fill="#8A8FA8"/>
	<rect x="136.8" y="52.8" width="98.4" height="10.8" fill="#B8BECC"/>
	<rect x="136.8" y="67.2" width="98.4" height="10.8" fill="#B8BECC"/>
	<rect x="136.8" y="81.6" width="98.4" height="10.8" fill="#B8BECC"/>
	<rect x="136.8" y="96" width="98.4" height="10.8" fill="#B8BECC"/>
	<rect x="136.8" y="111.6" width="98.4" height="15.6" fill="#565C6E"/>
	<text class="not-found__label" x="264" y="12">THIS PAGE</text>
	<rect class="not-found__frame" x="264.75" y="24.75" width="106.5"
		height="124.5"/>
	<text class="not-found__code" x="318" y="94" text-anchor="middle">404</text>
</svg>`;

/**
 * What a missing page shows between the header and the footer: an eyebrow, a
 * heading, the illustration, a text of lines, and buttons onwards.
 *
 * @param {import("../lib/types.ts").NotFound} notFound
 * @returns {import("../lib/html.js").Html}
 */
export const notFound = ({ eyebrow, heading, lines, links }) =>
	html`<div class="not-found">
		<p class="not-found__eyebrow">${eyebrow}</p>
		<h1 class="not-found__heading">${heading}</h1>
		${illustration}
		<p class="not-found__text">
			${lines.map((line, index) =>
				html`${index > 0 ? html`<br>` : ""}${line}`)}
		</p>
		${buttons(links)}
	</div>`;