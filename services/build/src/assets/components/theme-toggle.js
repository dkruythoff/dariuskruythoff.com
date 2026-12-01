const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const themes = /** @type {const} */ (["light", "dark"]);

// The icon for each theme: a file in src/icons, without .svg. The build can't
// check names used here, so keep them in step with the folder.
const icons = { light: "sun", dark: "moon" };

/**
 * Same markup as icon() in src/components/icon.js.
 *
 * @param {string} name
 */
const icon = (name) => `<svg class="icon" width="16" height="16"
	aria-hidden="true">
	<use href="/sprites.svg#${name}"></use>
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
			label.innerHTML = icon(icons[theme]);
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