/** A page in one of the site's other languages. */
export interface Translation {
	lang: string;
	/** The language's name in that language: "Español". */
	label: string;
	path: string;
}

/** What the layout and its components get for every page. */
export interface PageContext {
	lang: string;
	site: typeof import("../content/en/site.json");
	/** Id of the nav item to mark as current. */
	current?: string;
	/** This page in every other language. */
	translations: Translation[];
}

/** What the bare HTML document needs. */
export interface DocumentOptions {
	lang: string;
	title: string;
	/** Stylesheets loaded after the site's own. */
	styles?: string[];
}