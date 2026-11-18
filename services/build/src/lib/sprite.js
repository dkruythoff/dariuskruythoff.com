/**
 * Turns SVG files into one sprite: each file becomes a <symbol> with the
 * file's name as its id, so sun.svg is drawn with <use href="…#sun">.
 *
 * A symbol keeps the file's viewBox and drawing attributes (fill, stroke and
 * the like), so each icon says how it's drawn. Width, height and xmlns are
 * dropped: the page sets the size, and the sprite has its own namespace.
 *
 * Stops on a file it can't use, naming it: one that isn't .svg, one without
 * exactly one root <svg>, or one without a viewBox.
 *
 * @param {{ file: string, svg: string }[]} icons file name and contents
 * @returns {string}
 */
export const sprite = (icons) => {
	const symbols = icons.map(({ file, svg }) => {
		if (!file.endsWith(".svg")) {
			throw new Error(`${file}: not an .svg file`);
		}

		const root = svg.match(/^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/);
		if (!root || svg.match(/<svg\b/g)?.length !== 1) {
			throw new Error(`${file}: needs exactly one root <svg>`);
		}

		const [, attributes, body] = root;
		if (!/\sviewBox="/.test(attributes)) {
			throw new Error(`${file}: has no viewBox`);
		}

		const kept = attributes
			.replace(/\s(?:width|height|xmlns(?::\w+)?)="[^"]*"/g, "");
		const id = file.slice(0, -".svg".length);
		return `<symbol id="${id}"${kept}>${body}</symbol>`;
	});

	return `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>`;
};