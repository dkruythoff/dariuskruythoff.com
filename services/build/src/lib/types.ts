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

/** What the bare HTML document needs. */
export interface DocumentOptions {
	lang: string;
	title: string;
	/** Stylesheets loaded after the site's own. */
	styles?: string[];
}