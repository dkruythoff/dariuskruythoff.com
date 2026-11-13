/**
 * What the layout and its components get for every page.
 *
 * @typedef {object} PageContext
 * @property {string} lang
 * @property {typeof import("../content/en/site.json")} site
 * @property {string} [current] id of the nav item to mark as current
 */

/**
 * What the bare HTML document needs.
 *
 * @typedef {object} DocumentOptions
 * @property {string} lang
 * @property {string} title
 * @property {string[]} [styles] stylesheets loaded after the site's own
 */

// Makes this file a module, so other files can import the types above.
export {};