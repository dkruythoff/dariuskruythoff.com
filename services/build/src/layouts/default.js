import { header } from "../components/header.js";
import { html } from "../lib/html.js";

/**
 * The HTML document around every page: head, page frame and header.
 *
 * @param {import("../lib/types.js").PageContext} context
 * @param {import("../lib/html.js").Html} content
 * @returns {import("../lib/html.js").Html}
 */
export const layout = ({ lang, site, current }, content) => html`<!doctype html>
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
	<div class="page wrapper">
		${header({ lang, site, current })}
		${content}
	</div>
</body>
</html>`;