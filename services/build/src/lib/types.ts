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
	/** The year of the build, for the footer's copyright line. */
	year: number;
	/** This page's full address: "https://dariuskruythoff.com/en/". */
	url: string;
}

/** What a page tells its layout, besides its content. */
export interface PageOptions {
	/** The document's title; the site's name when left out. */
	title?: string;
	/** For search results and link previews; none, no preview tags. */
	description?: string;
	/** Stylesheets this page needs on top of the site's. */
	styles?: string[];
}

/** Whether the site's owner can be hired, and a link to get in touch. */
export interface Availability {
	/** Shown in bold, first: "Available". */
	status: string;
	/** The rest of the sentence. */
	text: string;
	/** A section of the home page, by its id. */
	link: { label: string; section: string };
}

/** One fact in the hero's info row. A link when it has an href. */
export interface InfoItem {
	/** A file in src/icons, without .svg. */
	icon: string;
	label: string;
	href?: string;
	/** Read out after the label, not shown: ", PDF". */
	hiddenText?: string;
}

/** The top of the home page. */
export interface Hero {
	/** Above the name, in capitals; a dot between parts. */
	eyebrow: string[];
	name: string;
	/** Under the name, as wide as the name. */
	intro: string;
	availability: Availability;
	info: InfoItem[];
}

/** Text alternatives for the illustration under the hero. */
export interface HeroIllustration {
	/** Describes the wide animation, and its still, as one image. */
	wide: string;
	/** Describes the phone fade as one image. */
	narrow: string;
	/** Describes the phone fade's still, a strip, as one image. */
	strip: string;
	/**
	 * The pause switch's name: what it switches, the same whether on or off.
	 * Lowercase, because the play or pause icon in front reads as its verb.
	 */
	pause: string;
}

/** An image file in src/assets, with its size in pixels. */
export interface Image {
	/** The path on the site: "/images/work/app.png". */
	src: string;
	alt: string;
	width: number;
	height: number;
}

/** A work row's picture: a screenshot, or a logo on its brand's tile. */
export interface Thumbnail extends Image {
	/** The same picture as AVIF, offered before src: "/images/work/aon.avif". */
	avif?: string;
	/** A logo, not a screenshot: shown on its brand's tile. */
	logo?: boolean;
}

/** The one project shown large at the top of the work section. */
export interface FeaturedWork {
	/** Above the title, in capitals: "Open source · ongoing". */
	meta: string;
	title: string;
	text: string;
	tags: string[];
	/** The code on GitHub. */
	link: { label: string; href: string };
	/** Shown at the top left, behind the app. */
	storybook: Image;
	/** Shown at the bottom right, in front of Storybook. */
	app: Image;
}

/** A project in the work section's list, under the featured one. */
export interface WorkRow {
	/** "2022 – 2024". */
	years: string;
	/** What it was, then for whom: "E-ticket store · HEMA". */
	title: string;
	text: string;
	tags: string[];
	image: Thumbnail;
}

/** A client's logo in the row under the work section's list. */
export interface ClientLogo {
	/** A file in src/icons, without .svg. */
	icon: string;
	/** The client's name, read out instead of the logo. */
	label: string;
	/** In pixels; tuned per logo so they look balanced together. */
	height: number;
}

/** The row of client logos, under its label. */
export interface ClientLogos {
	/** "Clients include". */
	label: string;
	logos: ClientLogo[];
}

/** A link that looks like a button, in a row of them. */
export interface ButtonLink {
	label: string;
	href: string;
	/** Read out after the label, not shown: ", PDF". */
	hiddenText?: string;
	/** The label's language: "es". Needed when it isn't the page's. */
	lang?: string;
	/** A file in src/icons, without .svg, shown after the label. */
	icon?: string;
	/** The primary look; a row has at most one. */
	primary?: boolean;
}

/** What a missing page shows between the header and the footer. */
export interface NotFound {
	/** In capitals, above the heading: "404 · Page not found". */
	eyebrow: string;
	heading: string;
	/** Sentences, each on its own line. */
	lines: string[];
	/** Onwards, into the page's own language. */
	links: ButtonLink[];
}

/** A title beside its text, as in the services and approach sections. */
export interface TextRow {
	title: string;
	text: string;
}

/**
 * A recommendation as its writer wrote it, with its translations: one entry
 * in src/content/recommendations.json, the same for every language.
 */
export interface RecommendationSource {
	/** Matches the role in each language's content: "nils". */
	id: string;
	name: string;
	/** The language it was written in: "nl". */
	lang: string;
	/** As written, typos included; one string per paragraph. */
	text: string[];
	/** The text in other languages, by language: { es: [...] }. */
	translated: Record<string, string[]>;
}

/** A recommendation as a page shows it. */
export interface Recommendation {
	/** Unique among the page's recommendations: "nils". */
	id: string;
	name: string;
	/** Under the name: "Lead Software Developer, Shipcloud". */
	role: string;
	/** The language it was written in. */
	lang: string;
	/** As written; one string per paragraph. */
	text: string[];
	/** In the page's language, shown first; none when written in it. */
	translation?: {
		/** Names the choice between both: "Translated from Dutch". */
		note: string;
		text: string[];
	};
}

/** The recommendations section's rows. */
export interface Recommendations {
	/** The choice that shows the translation: "translation". */
	translation: string;
	/** The choice that shows the original: "original". */
	original: string;
	items: Recommendation[];
}

/** The same page in one language, for search engines. */
export interface Alternate {
	/** A language, or "x-default" for the page any other language gets. */
	hreflang: string;
	/** The full address: "https://dariuskruythoff.com/es/". */
	href: string;
}

/** What the bare HTML document needs. */
export interface DocumentOptions {
	lang: string;
	title: string;
	/** Stylesheets loaded after the site's own. */
	styles?: string[];
	/** With a page's address, the description and link preview tags. */
	social?: { description: string; url: string };
	/** This page in every language, itself included. */
	alternates?: Alternate[];
}