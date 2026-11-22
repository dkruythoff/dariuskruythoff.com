import { html } from "../lib/html.js";

// Fonts the top of the home page shows: the header (mono), the body text and
// the name. Loaded before the stylesheet asks for them, so the text swaps to
// its own face sooner. A preloaded font a page doesn't use costs a download.
const fonts = [
	"ibm-plex-mono-latin-400-normal.woff2",
	"ibm-plex-sans-latin-400-normal.woff2",
	"public-sans-latin-500-normal.woff2",
];

/**
 * The bare HTML document: head and body, no page frame. Layouts and pages that
 * need a frame of their own build on this.
 *
 * @param {import("../lib/types.ts").DocumentOptions} options
 * @param {import("../lib/html.js").Html} content
 * @returns {import("../lib/html.js").Html}
 */
export const htmlDocument = ({ lang, title, styles = [] }, content) =>
	html`<!doctype html>
<html lang="${lang}">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="color-scheme" content="light dark">
	<title>${title}</title>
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
</head>
<body>
	${content}
</body>
</html>`;