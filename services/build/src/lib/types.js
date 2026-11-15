/**
 * A page in one of the site's other languages.
 *
 * @typedef {object} Translation
 * @property {string} lang
 * @property {string} label the language's name in that language: "Español"
 * @property {string} path
 */

/**
 * What the layout and its components get for every page.
 *
 * @typedef {object} PageContext
 * @property {string} lang
 * @property {typeof import("../content/en/site.json")} site
 * @property {string} [current] id of the nav item to mark as current
 * @property {Translation[]} translations this page in every other language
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