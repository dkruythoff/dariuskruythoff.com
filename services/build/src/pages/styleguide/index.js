import { readFile } from "node:fs/promises";
import { availability } from "../../components/availability.js";
import { buttons } from "../../components/buttons.js";
import { clientLogos } from "../../components/client-logos.js";
import { featuredWork } from "../../components/featured-work.js";
import { footer } from "../../components/footer.js";
import { header } from "../../components/header.js";
import { hero } from "../../components/hero.js";
import { heroIllustration } from "../../components/hero-illustration.js";
import { icon, iconNames } from "../../components/icon.js";
import { infoRow } from "../../components/info-row.js";
import { notFound } from "../../components/not-found.js";
import { recommendations } from "../../components/recommendations.js";
import { tags } from "../../components/tags.js";
import { textRows } from "../../components/text-rows.js";
import { themeToggle } from "../../components/theme-toggle.js";
import { workRow } from "../../components/work-row.js";
import { htmlDocument } from "../../layouts/document.js";
import { html } from "../../lib/html.js";

/**
 * Written once, at /styleguide/, with example content instead of site
 * content.
 */
export const localised = false;

// Tokens and font faces come from the stylesheet itself, so the styleguide
// shows every token there is, and nothing else.
const css = await readFile(
	new URL("../../assets/styles.css", import.meta.url),
	"utf8",
);

/** @param {string} group e.g. "color" for every --color-* token */
const tokens = (group) => {
	const declaration = new RegExp(
		`^\\s*(--${group}-[\\w-]+):\\s*([^;]+);`,
		"gm",
	);
	return [...css.matchAll(declaration)]
		.map(([, name, value]) => ({ name, value }));
};

/**
 * Splits light-dark(light, dark) at its top-level comma. Any other value is
 * the same in both themes.
 *
 * @param {string} value
 */
const schemes = (value) => {
	const inner = value.match(/^light-dark\((.*)\)$/)?.[1];
	if (inner === undefined) return { light: value, dark: value };

	let depth = 0;
	for (const [index, character] of [...inner].entries()) {
		if (character === "(") depth += 1;
		if (character === ")") depth -= 1;
		if (character === "," && depth === 0) {
			return {
				light: inner.slice(0, index).trim(),
				dark: inner.slice(index + 1).trim(),
			};
		}
	}
	return { light: value, dark: value };
};

const colours = tokens("color")
	.map(({ name, value }) => ({ name, ...schemes(value) }));

const faces = [
	...css.matchAll(/font-family: "([^"]+)";\s*font-weight: (\d+);/g),
].map(([, family, weight]) => ({ family, weight }));

const fonts = tokens("font").map(({ name, value }) => ({
	name,
	value,
	weights: faces
		.filter(({ family }) => value.startsWith(`"${family}"`))
		.map(({ weight }) => weight),
}));

/** @type {import("../../lib/types.ts").PageContext["site"]} */
const example = {
	name: "Example name",
	languageName: "Example language",
	header: {
		homeLabel: "Example name, home",
		navLabel: "Example",
		nav: [
			{ id: "one", label: "Item one" },
			{ id: "two", label: "Item two" },
			{ id: "three", label: "Item three" },
		],
		theme: {
			light: { label: "Light", name: "Switch to light theme" },
			dark: { label: "Dark", name: "Switch to dark theme" },
		},
	},
	footer: {
		credit: "An example credit, saying who made the site and how.",
		styleguide: "Styleguide",
		analytics: "An example note on how visits are counted.",
	},
};

/**
 * Example language links. They stay on this page: the styleguide has no
 * other language.
 *
 * @param {...string} labels
 * @returns {import("../../lib/types.ts").Translation[]}
 */
const exampleTranslations = (...labels) =>
	labels.map((label) => ({ lang: "en", label, path: "/styleguide/" }));

const oneLanguage = exampleTranslations("Language");

const exampleTags = [
	"Tag one",
	"Tag two",
	"Tag three",
	"Tag four",
	"Tag five",
	"Tag six",
];

/** @type {import("../../lib/types.ts").Availability} */
const exampleAvailability = {
	status: "Status",
	text: "and a sentence that says for what, and from where",
	link: { label: "Example link", section: "one" },
};

/** @type {import("../../lib/types.ts").InfoItem[]} */
const exampleInfo = [
	{ icon: "map-pin", label: "A plain fact" },
	{ icon: "message-square", label: "Another plain fact" },
	{ icon: "github", label: "A link", href: "/styleguide/" },
	{
		icon: "file-down",
		label: "A file",
		hiddenText: ", file type",
		href: "/styleguide/",
	},
];

/** @type {import("../../lib/types.ts").Hero} */
const exampleHero = {
	eyebrow: ["Eyebrow one", "eyebrow two"],
	name: "Example name",
	intro: "An intro of a sentence or two, wrapped at the name's width, in"
		+ " the muted colour.",
	availability: exampleAvailability,
	info: exampleInfo,
};

/** @type {import("../../lib/types.ts").HeroIllustration} */
const exampleIllustration = {
	wide: "An example description of the wide image",
	narrow: "An example description of the narrow image",
	strip: "An example description of the narrow still",
	pause: "example label",
};

/** @type {import("../../lib/types.ts").FeaturedWork} */
const exampleFeatured = {
	meta: "Example meta · line",
	title: "Example project",
	text: "A sentence or two about the project, in the muted colour.",
	tags: ["Tag one", "Tag two", "Tag three"],
	link: { label: "Example link", href: "/styleguide/" },
	storybook: {
		src: "/images/work/shipments-dashboard-storybook.png",
		alt: "The back screenshot",
		width: 1280,
		height: 560,
	},
	app: {
		src: "/images/work/shipments-dashboard-app.png",
		alt: "The front screenshot",
		width: 1280,
		height: 450,
	},
};

/** @type {import("../../lib/types.ts").WorkRow[]} */
const exampleRows = [
	{
		years: "2020 – 2022",
		title: "Example project · with a screenshot",
		text: "A sentence or two about the project, in the muted colour.",
		tags: ["Tag one", "Tag two", "Tag three"],
		image: {
			src: "/images/work/aon.png",
			avif: "/images/work/aon.avif",
			alt: "An example screenshot",
			width: 800,
			height: 400,
		},
	},
	{
		years: "2018 – 2020",
		title: "Example project · with a logo",
		text: "A sentence or two about the project, in the muted colour.",
		tags: ["Tag one", "Tag two", "Tag three"],
		image: {
			src: "/images/work/shipcloud.svg",
			alt: "",
			width: 1723,
			height: 352,
			logo: true,
		},
	},
];

/** @type {import("../../lib/types.ts").ClientLogos} */
const exampleClients = {
	label: "Example label",
	logos: [
		{ icon: "hema", label: "Client one", height: 36 },
		{ icon: "aon", label: "Client two", height: 26 },
		{ icon: "epo", label: "Client three", height: 32 },
		{ icon: "klm", label: "Client four", height: 30 },
		{ icon: "tudelft", label: "Client five", height: 28 },
		{ icon: "planetx", label: "Client six", height: 36 },
	],
};

/** @type {import("../../lib/types.ts").TextRow[]} */
const exampleTextRows = [
	{
		title: "Short title",
		text: "A sentence beside the title, in the muted colour.",
	},
	{
		title: "A somewhat longer title",
		text: "A longer text, which wraps within its own column, so every title"
			+ " keeps its place in the column beside it.",
	},
	{ title: "Title", text: "A short text." },
];

/**
 * Example recommendations. Each copy on the page needs its own ids: radio
 * buttons with the same name form one group across the page.
 *
 * @param {string} copy added to every id
 * @returns {import("../../lib/types.ts").Recommendations}
 */
const exampleRecommendations = (copy) => ({
	translation: "translation",
	original: "original",
	items: [
		{
			id: `same-${copy}`,
			name: "Example writer",
			role: "Example role, Example company",
			lang: "en",
			text: [
				"An example recommendation in the page's language, shown as"
					+ " written.",
				"A second paragraph.",
			],
		},
		{
			id: `translated-${copy}`,
			name: "Another writer",
			role: "Another role, Another company",
			lang: "nl",
			text: ["Een voorbeeld in de taal waarin het geschreven is."],
			translation: {
				note: "Translated from Dutch",
				text: ["An example in the language it was written in."],
			},
		},
	],
});

/** @type {import("../../lib/types.ts").NotFound} */
const exampleNotFound = {
	eyebrow: "Example · eyebrow",
	heading: "An example heading.",
	lines: [
		"A first sentence, on its own line.",
		"A second sentence, on the next:",
	],
	links: [
		{ label: "Primary action", href: "/styleguide/", primary: true },
		{ label: "Secondary", href: "/styleguide/" },
		{ label: "Another", href: "/styleguide/" },
	],
};

/**
 * A section of this page, with an id from its heading for the contents to
 * link to.
 *
 * @param {string} heading
 * @param {import("../../lib/html.js").Html} body
 */
const section = (heading, body) => {
	const id = heading.toLowerCase().replaceAll(" ", "-");
	return {
		id,
		heading,
		markup: html`<section id="${id}">
			<h2>${heading}</h2>
			${body}
		</section>`,
	};
};

const sections = [
	section("Colour", html`
		<table class="colours">
			<thead>
				<tr>
					<th scope="col">Token</th>
					<th scope="col">Light</th>
					<th scope="col">Dark</th>
				</tr>
			</thead>
			<tbody>
				${colours.map(({ name, light, dark }) => html`<tr
					style="--swatch: var(${name})">
					<th scope="row"><code>${name}</code></th>
					<td data-scheme="light">
						<span class="colours__swatch"></span><code>${light}</code>
					</td>
					<td data-scheme="dark">
						<span class="colours__swatch"></span><code>${dark}</code>
					</td>
				</tr>`)}
			</tbody>
		</table>
	`),

	section("Type", html`
		${fonts.map(({ name, value, weights }) => html`<div class="font">
			<p><code>${name}: ${value}</code></p>
			${weights.map((weight) => html`<p
				class="font__sample"
				style="font-family: var(${name}); font-weight: ${weight}">
				<code>${weight}</code> Sphinx of black quartz, judge my vow
			</p>`)}
		</div>`)}
		<p>Sizes per role follow with the blocks that use them.</p>
	`),

	section("Spacing", html`
		<ul class="tokens">
			${tokens("space").map(({ name, value }) => html`<li
				class="tokens__item"
				style="--space: var(${name})">
				<code>${name}</code>
				<code>${value}</code>
				<span class="tokens__bar"></span>
			</li>`)}
		</ul>
	`),

	section("Layout", html`
		<p>The page's width and the smallest height of a target.</p>
		<ul class="tokens">
			${[...tokens("page"), ...tokens("target")].map(({ name, value }) =>
				html`<li class="tokens__item">
					<code>${name}</code>
					<code>${value}</code>
				</li>`)}
		</ul>
	`),

	section("Motif bar", html`
		<p>
			The site's one decorative element. Used in section headings, the
			current navigation item and illustration labels; nowhere else. The
			<code>.motif</code> class draws it in front of the element's text.
		</p>
		<p class="motif">Example text</p>
	`),

	section("Section heading", html`
		<p>
			An <code>h2</code> on the site, with the motif bar in front. Shown
			here as a paragraph, so this page's own headings stay in order.
		</p>
		<p class="section-heading motif">Example heading</p>
	`),

	section("Icons", html`
		<p>
			Every file in <code>src/icons</code>, drawn from
			<code>/sprites.svg</code>. An icon takes the text colour and is 1rem,
			unless the block around it sets <code>--icon-size</code>.
		</p>
		<ul class="icons">
			${iconNames.map((name) => html`<li class="icons__item">
				${icon(name)}<code>${name}</code>
			</li>`)}
		</ul>
	`),

	section("Links", html`
		<p>
			Running text with <a href="/styleguide/">an example link</a> in it.
			A link takes the colour around it; hover thickens its underline. Press
			Tab to see the focus ring, which every focusable element gets. Header
			links differ only in being underlined on hover alone.
		</p>
	`),

	section("Buttons", html`
		<p>
			Links that look like buttons, at least 48px tall, in a list that
			wraps. Secondary unless <code>data-variant="primary"</code> says
			otherwise; an icon goes after the label. Hover underlines the label;
			Tab shows the focus ring.
		</p>
		${buttons([
			{ label: "Primary action", href: "/styleguide/", primary: true },
			{ label: "Secondary action", href: "/styleguide/" },
			{ label: "With an icon", href: "/styleguide/", icon: "file-down" },
		])}
		<h3>In a narrow space</h3>
		<p>
			A button is as wide as its label until the space runs out; then the
			label wraps.
		</p>
		<div class="narrow">
			${buttons([
				{
					label: "A primary action with a label too long for one line",
					href: "/styleguide/",
					primary: true,
				},
				{
					label: "A secondary action with a label too long for one line",
					href: "/styleguide/",
				},
			])}
		</div>
	`),

	section("Tags", html`
		<p>
			A list of any number of tags, which wraps when space runs out. Not
			interactive, so no states.
		</p>
		${tags(exampleTags)}
		<h3>In a narrow space</h3>
		<div class="narrow">${tags(exampleTags)}</div>
	`),

	section("Availability box", html`
		<p>
			A status in bold, a sentence, and a link to a section of the home page
			on its own line. In the hero it's exactly as wide as the name.
		</p>
		${availability(exampleAvailability, "en")}
	`),

	section("Info row", html`
		<p>
			Any number of facts, each with an icon. A fact with a link is in the
			text colour, the others are muted. Hidden text after a label, like
			", PDF", is read out but not shown.
		</p>
		${infoRow(exampleInfo)}
		<h3>In a narrow space</h3>
		<div class="narrow">${infoRow(exampleInfo)}</div>
	`),

	section("Hero", html`
		<p>
			The top of the home page: an eyebrow with a dot between its parts,
			the name as the page's <code>h1</code>, then the intro and the
			availability box, exactly as wide as the name, and the info row.
			Shown with its <code>h1</code> as the page shows it.
		</p>
		${hero(exampleHero, "en")}
		<h3>In a narrow space</h3>
		<p>
			The eyebrow breaks after a dot. The name's size follows the window,
			not the space around it.
		</p>
		<div class="narrow">${hero(exampleHero, "en")}</div>
	`),

	section("Hero illustration", html`
		<p>
			The design's own animation, a 16-second loop. It scales with its
			column: every position is a share of its width. Screen readers get
			one description instead of the moving parts.
		</p>
		<p>
			The switch at the bottom right pauses it, without JavaScript, and is
			live on every example here. It's on while the animation plays; its
			label stays the same, and the icon shows what pressing it does.
			Hidden with reduced motion, when nothing moves.
		</p>
		${heroIllustration(exampleIllustration)}
		<h3>In a narrow space</h3>
		<p>
			At 34.5rem wide or less (a 600px window, less the page's padding) the
			illustration measures itself and shows a simpler fade instead, a
			10-second loop.
		</p>
		<div class="narrow">${heroIllustration(exampleIllustration)}</div>
		<h3>Stills, for reduced motion</h3>
		<p>
			With reduced motion on, a still replaces each animation. They're shown
			here whatever the setting. Each comes in both themes; the theme
			toggle switches them.
		</p>
		<div class="stills">${heroIllustration(exampleIllustration)}</div>
		<div class="narrow stills">${heroIllustration(exampleIllustration)}</div>
	`),

	section("Featured work", html`
		<p>
			The one project shown large in the work section, under a line like
			every item there. Always two screenshots in a 9:4 box: the first at the
			top left, the second in front of it at the bottom right, each 64% wide.
			The screenshots here are the site's own.
		</p>
		${featuredWork(exampleFeatured)}
		<h3>In a narrow space</h3>
		<p>The box keeps its shape and the overlap scales with it.</p>
		<div class="narrow">${featuredWork(exampleFeatured)}</div>
	`),

	section("Work rows", html`
		<p>
			Any number of projects under the featured one, each under a line; the
			last gets a line below it too. The thumbnail is a 2:1 crop from the
			top of a screenshot, or a logo on its brand's tile when
			<code>logo</code> is set. The screenshots here are the site's own.
		</p>
		<div>${exampleRows.map(workRow)}</div>
		<h3>In a narrow space</h3>
		<p>
			The row measures its own width. Below 34.5rem (552px) the thumbnail
			sits centred above the text, at least 15rem wide.
		</p>
		<div class="narrow">${exampleRows.map(workRow)}</div>
	`),

	section("Client logos", html`
		<p>
			A label, then any number of logos from the icon sprite, centred and
			wrapping, in the dimmed <code>--color-logo</code>. Each logo keeps its
			own shape at a height set per logo, so they look balanced together.
			Screen readers read each logo's name. The logos here are the site's
			own.
		</p>
		${clientLogos(exampleClients)}
		<h3>In a narrow space</h3>
		<div class="narrow">${clientLogos(exampleClients)}</div>
	`),

	section("Text rows", html`
		<p>
			Any number of rows, each a title beside its text, under a line; the
			last gets a line below it too. The titles share one column as wide as
			the longest, so they all line up. The services and approach sections
			use them.
		</p>
		${textRows(exampleTextRows)}
		<h3>In a narrow space</h3>
		<p>Below 34.5rem, each title sits above its text.</p>
		<div class="narrow">${textRows(exampleTextRows)}</div>
	`),

	section("Recommendations", html`
		<p>
			Stacked text rows: the writer's name and role above the quote, at any
			width. A quote written in another language shows its translation
			first. Two radio buttons, under a note that says it's a translation,
			show the original instead, without JavaScript.
		</p>
		${recommendations(exampleRecommendations("wide"), "en")}
		<h3>In a narrow space</h3>
		<p>
			Below 42rem, the radio buttons sit below the name instead of beside
			it.
		</p>
		<div class="narrow">
			${recommendations(exampleRecommendations("narrow"), "en")}
		</div>
	`),

	section("Statement", html`
		<p>
			A big, light sentence that sums up a section, at most
			<code>30ch</code> wide.
		</p>
		<p class="statement">
			An example statement, long enough to show how it wraps.
		</p>
		<h3>Large</h3>
		<p>
			<code>data-variant="large"</code>: bigger, tighter, and as wide as the
			column allows. Closes the contact section.
		</p>
		<p class="statement" data-variant="large">
			An example statement, long enough to show how it wraps.
		</p>
	`),

	section("Footer", html`
		<p>
			The credit, the analytics note, and the copyright line with the year
			of the build and a link to this page, centred, each on its own line. A
			line above; no space of its own above that line.
		</p>
		${footer({ site: example, year: 2026 })}
		<h3>In a narrow space</h3>
		<p>Each line wraps within itself, still centred.</p>
		<div class="narrow">${footer({ site: example, year: 2026 })}</div>
	`),

	section("Not found", html`
		<p>
			What the 404 shows between header and footer, centred there. The
			drawing's labels stay English in every language. Shown with its
			<code>h1</code> as the page shows it.
		</p>
		${notFound(exampleNotFound)}
		<h3>In a narrow space</h3>
		<p>
			The drawing shrinks with the space, the buttons wrap. The heading's
			size follows the window, not the space around it.
		</p>
		<div class="narrow">${notFound(exampleNotFound)}</div>
	`),

	section("Header", html`
		<p>
			The logo, and on the right one link per other language, each to the
			same page in that language, then the theme toggle. The navigation
			has its own row below them. Every toggle here is live and switches
			this page; they follow each other.
		</p>
		<h3>With a current item</h3>
		${header({
			lang: "en",
			site: example,
			current: "two",
			translations: oneLanguage,
		})}
		<h3>Without a current item, as on the 404</h3>
		${header({ lang: "en", site: example, translations: oneLanguage })}
		<h3>With several other languages</h3>
		${header({
			lang: "en",
			site: example,
			translations: exampleTranslations("Language one", "Language two"),
		})}
		<h3>With no other language</h3>
		${header({ lang: "en", site: example, translations: [] })}
		<h3>In a narrow space</h3>
		<p>
			The header measures its own width, not the window's. Below 22rem the
			tools sit closer and each language link shows its code instead of
			its name.
		</p>
		<div class="narrow">
			${header({
				lang: "en",
				site: example,
				current: "two",
				translations: exampleTranslations("Language one", "Language two"),
			})}
		</div>
	`),
];

/** @returns {import("../../lib/html.js").Html} */
export const render = () => htmlDocument({
	lang: "en",
	title: "Styleguide",
	styles: [
		"/hero-flow.css",
		"/hero-illustration.css",
		"/not-found.css",
		"/styleguide.css",
	],
}, html`<main class="styleguide wrapper">
	<div class="styleguide-theme">${themeToggle({ site: example })}</div>
	<h1>Styleguide</h1>
	<p>
		The site's building blocks, with example content. Tokens are read from
		the stylesheet, so this page can't drift from it.
	</p>
	<nav class="styleguide-contents" id="contents"
		aria-labelledby="contents-heading">
		<h2 id="contents-heading">Contents</h2>
		<ol>
			${sections.map(({ id, heading }) => html`<li>
				<a href="#${id}">${heading}</a>
			</li>`)}
		</ol>
	</nav>
	${sections.map(({ markup }) => markup)}
	<a class="styleguide-to-contents" href="#contents">Contents</a>
</main>`);