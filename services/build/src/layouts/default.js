import { html } from "../lib/html.js";

/**
 * The page frame around every page.
 *
 * @param {object} context
 * @param {string} context.lang
 * @param {typeof import("../content/en/site.json")} context.site
 * @param {import("../lib/html.js").Html} content
 * @returns {import("../lib/html.js").Html}
 */
export const layout = ({ lang, site }, content) => html`<!doctype html>
<html lang="${lang}">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="color-scheme" content="light dark">
	<title>${site.name}</title>
	<link rel="icon" href="/favicon.svg">
	<link rel="stylesheet" href="/styles.css">
</head>
<body>
	${content}
</body>
</html>`;