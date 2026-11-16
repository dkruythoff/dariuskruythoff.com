const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const themes = ["light", "dark"];

// From Lucide (lucide.dev, ISC licence): sun for light, moon for dark. Drawn
// like the icons in src/components/icon.js; keep the two alike.
const shapes = {
	light: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/>
		<path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/>
		<path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/>
		<path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/>
		<path d="m19.07 4.93-1.41 1.41"/>`,
	dark: `<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>`,
};

/** @param {string} shape */
const icon = (shape) => `<svg aria-hidden="true" width="16" height="16"
	viewBox="0 0 24 24" fill="none" stroke="currentColor"
	stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
	${shape}
</svg>`;

/** What applies when the visitor has made no choice. */
const systemTheme = () => (systemDark.matches ? "dark" : "light");

/** The theme in effect: the visitor's choice, or else the system's. */
const currentTheme = () => root.dataset.theme ?? systemTheme();

/**
 * A choice is only kept when it differs from the system's. Choosing what the
 * system already says clears it, so the site follows the system again.
 *
 * The inline script in the document head applies the stored choice before
 * the first paint; keep the storage key the same in both.
 *
 * @param {string} theme "light" or "dark"
 */
const choose = (theme) => {
	const override = theme === systemTheme() ? undefined : theme;

	if (override) root.dataset.theme = override;
	else delete root.dataset.theme;

	try {
		if (override) localStorage.setItem("theme", override);
		else localStorage.removeItem("theme");
	} catch {
		// Storage can be blocked. The choice then lasts for this page only.
	}
};

/**
 * Switches between the light and the dark theme.
 *
 * Renders its own button, so without this script the element stays empty.
 * The `light` and `dark` attributes hold the label for each theme, and
 * `light-name` and `dark-name` the fuller name a screen reader announces
 * ("Switch to light theme"). The element's `to` attribute names the theme a
 * click switches to; the stylesheet shows the label that matches it.
 */
class ThemeToggle extends HTMLElement {
	#update = () => {
		const to = currentTheme() === "dark" ? "light" : "dark";
		const name = this.getAttribute(`${to}-name`);
		const button = this.querySelector("button");

		this.setAttribute("to", to);

		// Without a name, the visible label is what gets announced.
		if (name) button?.setAttribute("aria-label", name);
		else button?.removeAttribute("aria-label");
	};

	#toggle = () => {
		const theme = this.getAttribute("to") ?? systemTheme();

		// Fades the page from one theme to the other, where the browser can.
		// The stylesheet sets how long that takes.
		if (document.startViewTransition) {
			document.startViewTransition(() => choose(theme));
		} else {
			choose(theme);
		}
	};

	// Another toggle on the same page can change the theme too.
	#observer = new MutationObserver(this.#update);

	#render() {
		const button = document.createElement("button");
		button.type = "button";

		for (const theme of themes) {
			const label = document.createElement("span");
			label.dataset.to = theme;
			label.innerHTML = icon(shapes[theme]);
			label.append(this.getAttribute(theme) ?? "");
			button.append(label);
		}

		this.replaceChildren(button);
	}

	connectedCallback() {
		this.#render();
		this.#update();
		this.addEventListener("click", this.#toggle);
		this.#observer.observe(root, { attributeFilter: ["data-theme"] });
		systemDark.addEventListener("change", this.#update);
	}

	disconnectedCallback() {
		this.removeEventListener("click", this.#toggle);
		this.#observer.disconnect();
		systemDark.removeEventListener("change", this.#update);
	}
}

customElements.define("theme-toggle", ThemeToggle);