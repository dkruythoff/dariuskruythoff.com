/**
 * An image's size at the width it's shown, in its own ratio, for its width
 * and height attributes. With the stylesheet, CSS sets the width and the
 * attributes only give the ratio; without it, the image shows at this size
 * instead of its full pixel size.
 *
 * @param {{ width: number, height: number }} size the file's size in pixels
 * @param {number} width the width it's shown at
 * @returns {{ width: number, height: number }}
 */
export const shownSize = (size, width) => ({
	width,
	height: Math.round((size.height * width) / size.width),
});