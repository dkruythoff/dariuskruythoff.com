import { html } from "../lib/html.js";

/**
 * The theme toggle's element, carrying the label for each theme. It's empty
 * on purpose: the web component in assets/components/theme-toggle.js renders
 * the button, so without JavaScript there is nothing to see.
 *
 * @param {Pick<import("../lib/types.ts").PageContext, "site">} context
 * @returns {import("../lib/html.js").Html}
 */
export const themeToggle = ({ site }) => html`<theme-toggle
	light="${site.header.theme.light}"
	dark="${site.header.theme.dark}"></theme-toggle>`;