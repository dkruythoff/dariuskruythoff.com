/** @type {Record<string, string>} */
const entities = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#39;",
};

/** Markup that is safe to output as is. */
export class Html {
	/** @param {string} value */
	constructor(value) {
		this.value = value;
	}

	toString() {
		return this.value;
	}
}

/**
 * @param {unknown} value
 * @returns {string}
 */
const render = (value) => {
	if (value instanceof Html) return value.value;
	if (Array.isArray(value)) return value.map(render).join("");
	if (value === null || value === undefined || value === false) return "";
	return String(value).replace(/[&<>"']/g, (character) => entities[character]);
};

/**
 * Template tag that escapes interpolated values, unless they come from another
 * html`` template.
 *
 * @param {TemplateStringsArray} strings
 * @param {...unknown} values
 * @returns {Html}
 */
export const html = (strings, ...values) =>
	new Html(String.raw({ raw: strings }, ...values.map(render)));