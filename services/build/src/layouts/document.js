import { html } from "../lib/html.js";

// Fonts the top of the home page shows: the header (mono), the body text and
// the name. Loaded before the stylesheet asks for them, so the text swaps to
// its own face sooner. A preloaded font a page doesn't use costs a download.
const fonts = [
	"ibm-plex-mono-latin-400-normal.woff2",
	"ibm-plex-sans-latin-400-normal.woff2",
	"public-sans-latin-500-normal.woff2",
];

// Visits are counted by the self-hosted Umami. The tracker only runs on the
// live domain, so local builds aren't counted. Without JavaScript, Umami's
// pixel counts the visit instead, wherever the page runs.
const analytics = {
	src: "https://stats.sirv.es/script.js",
	websiteId: "398da2af-60f5-49ff-8bd5-cd53447f374d",
	domains: "dariuskruythoff.com",
	pixel: "https://stats.sirv.es/p/r3CM65dhT",
};

/**
 * The description, and what link previews (Slack, LinkedIn, WhatsApp and the
 * like) show: the title, the description and the language's social image,
 * rendered from the design's social-preview.html (one file per language).
 * Its address must be absolute.
 *
 * @param {string} lang
 * @param {string} title
 * @param {NonNullable<import("../lib/types.ts").DocumentOptions["social"]>}
 *   social
 */
const socialTags = (lang, title, { description, url }) => html`<meta
		name="description" content="${description}">
	<meta property="og:type" content="website">
	<meta property="og:title" content="${title}">
	<meta property="og:description" content="${description}">
	<meta property="og:url" content="${url}">
	<meta property="og:image"
		content="${new URL(`/${lang}/og-image.png`, url)}">
	<meta property="og:image:width" content="1200">
	<meta property="og:image:height" content="630">
	<meta name="twitter:card" content="summary_large_image">`;

/**
 * The bare HTML document: head and body, no page frame. Layouts and pages that
 * need a frame of their own build on this.
 *
 * @param {import("../lib/types.ts").DocumentOptions} options
 * @param {import("../lib/html.js").Html} content
 * @returns {import("../lib/html.js").Html}
 */
export const htmlDocument = (
	{ lang, title, styles = [], social, alternates = [] },
	content,
) =>
	html`<!doctype html>
<html lang="${lang}">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="color-scheme" content="light dark">
	<title>${title}</title>
	${social ? socialTags(lang, title, social) : ""}
	${alternates.map(({ hreflang, href }) => html`<link rel="alternate"
		hreflang="${hreflang}" href="${href}">`)}
	<script>
		// Applies the visitor's stored theme before the first paint. The theme
		// toggle (assets/components/theme-toggle.js) stores it.
		try {
			const theme = localStorage.getItem("theme");
			if (theme) document.documentElement.dataset.theme = theme;
		} catch {}
	</script>
	<link rel="icon" href="/favicon.svg">
	${fonts.map((file) => html`<link rel="preload" href="/fonts/${file}"
		as="font" type="font/woff2" crossorigin>`)}
	<link rel="stylesheet" href="/styles.css">
	${styles.map((href) => html`<link rel="stylesheet" href="${href}">`)}
	<script type="module" src="/main.js"></script>
	<script defer src="${analytics.src}"
		data-website-id="${analytics.websiteId}"
		data-domains="${analytics.domains}"></script>
</head>
<body>
	${content}
	<noscript><img src="${analytics.pixel}" alt="" hidden></noscript>
</body>
</html>`;