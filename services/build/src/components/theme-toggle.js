import { html } from "../lib/html.js";

/**
 * The theme toggle's element. For each theme it carries the visible label
 * and the fuller name a screen reader announces. It's empty on purpose: the
 * web component in assets/components/theme-toggle.js renders the button, so
 * without JavaScript there is nothing to see.
 *
 * @param {Pick<import("../lib/types.ts").PageContext, "site">} context
 * @returns {import("../lib/html.js").Html}
 */
export const themeToggle = ({ site }) => html`<theme-toggle
	light="${site.header.theme.light.label}"
	light-name="${site.header.theme.light.name}"
	dark="${site.header.theme.dark.label}"
	dark-name="${site.header.theme.dark.name}"></theme-toggle>`;