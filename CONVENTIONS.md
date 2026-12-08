# Conventions

How the code of this site is shaped. A new piece follows the pattern of the
pieces that exist; a new pattern gets a line here once it's settled.

## Running

- Everything runs through Docker Compose, which pins the Node version:
  `docker compose run --rm build` builds, `docker compose run --rm build npm
  test` runs the tests, and `docker compose up caddy` serves the build as
  production does, on http://localhost:8080.
- One service per folder under `services/`. `services/build` is the Node
  build script and everything it builds from.

## Structure (`services/build/src`)

- `lib/`: helpers without site knowledge, like the `html` template tag.
- `layouts/`: the document and the page frame. A page calls its own layout.
- `components/`: server components. Each is a function that takes data and
  returns markup.
- `pages/`: one file per page; the file path is the route.
  `pages/about/index.js` becomes `/<lang>/about/`. A page that exports
  `localised = false`, like the styleguide, is built once, without content
  or a language prefix.
- `content/<lang>/`: all text, as JSON. `site.json` holds what every page
  shares, `pages/` mirrors `src/pages`. A language is a folder: adding one
  needs no code. Every language has the same files and keys as English; a
  test fails when they differ.
- Text that isn't written per language sits in `content/` itself, like the
  recommendations in `recommendations.json`: each as its writer wrote it,
  with its translations next to it. A language without a translation shows
  the original.
- `icons/`: one SVG file per icon, built into `/sprites.svg`.
- `assets/`: copied to the site as is. Styles, fonts, and client code.
- `vendor/`: code delivered from outside, kept as it came, so these
  conventions don't apply to it. Any change is listed at the top of the
  file.

## JavaScript

- Plain JavaScript, typed with JSDoc. No build step for code.
- Shared types are the one place with TypeScript: they're written in
  `lib/types.ts` and imported in JSDoc comments, as
  `import("../lib/types.ts").PageContext`. No code imports that file, so
  nothing compiles it.
- A test sits next to the file it tests, as `<name>.test.js`. Server
  components and `lib` helpers have tests. Client components have none yet,
  because the tests don't run in a browser.
- Markup comes from the `html` tag, which escapes every value it's given.
- A function asks for exactly the fields it uses, as
  `Pick<PageContext, "lang" | "site">`, not the whole object.

## Server and client components

Ideally everything is a component: something new that fits an existing
pattern becomes one. Two kinds, in two folders with the same name on
purpose:

- **Server components** (`src/components`) run in the build and return
  markup.
- **Client components** (`src/assets/components`) are web components that
  run in the browser.
- `assets/main.js` is the site's one script. Every client component is
  imported there: a new component is a new import.
- If it can work without JavaScript, it works without JavaScript. This goes
  for anything, the hero animation included. Needing JavaScript for
  something that could do without is a mistake, or a gap in what we knew
  when building it.
- A component that only exists with JavaScript renders its own contents in
  the browser. The server outputs the empty element, with what it needs to
  know (like its labels) as attributes.
- A component that adds JavaScript to something that works without it gets
  its full markup from the server.
- The inline script in the document head does one thing: apply the stored
  theme before the first paint.

## Icons

- One SVG file per icon in `src/icons`, named after the icon. The file says
  how the icon is drawn (stroke or fill), so it can be opened and edited on
  its own.
- Any single-colour drawing in `currentColor` belongs there too, like the
  site's logo (`dk-logo.svg`). The favicon doesn't: it's a file of its own and
  picks its colour inside the SVG.
- The build turns the folder into `/sprites.svg`, one `<symbol>` per file,
  and stops on a file it can't use.
- Server and client draw an icon the same way, with
  `<svg class="icon"><use href="/sprites.svg#name">`. The server checks the
  name exists; the client can't.
- Size is set in CSS: an icon is 1rem, and the block around it sets
  `--icon-size` to change that. The `<svg>` also carries `width="16"
  height="16"`, only so it stays small when the stylesheet doesn't load.
- A drawing that isn't square, like a client logo, is drawn in its own
  shape instead of the square `.icon` box: the server puts the file's size
  in the `<svg>`'s viewBox (`iconSize(name)`), so one side sets the other.

## Images

- Images live in `assets/images/`, so they're served from `/images/`.
- Every `<img>` has `alt`, and `width` and `height`, so the page keeps their
  space before they load. The content JSON holds the file's size in pixels;
  the component writes the size it's shown at, in the same ratio
  (`shownSize()`), so the image is that size without the stylesheet. CSS
  sets the displayed size and keeps the ratio with `block-size: auto`.
- An image below the first screen gets `loading="lazy"` and
  `decoding="async"`.
- A screenshot can come with an AVIF of the same picture, as `avif` next to
  `src` in the content. It's offered first in a `<picture>`; the PNG or JPG
  stays as the fallback. Work rows support it so far.
- The link preview image is one per language, in `assets/<lang>/`, so it's
  served as `/<lang>/og-image.png`.

## Pages and the head

- A page with a description is meant to be found: it gets the description,
  the link preview tags, and `hreflang` alternates for every language, with
  English as `x-default`. A page without one, like the 404, gets none.

## Accessibility

- Text meets WCAG AA contrast in both themes; so do focus rings and the
  edges of controls.
- Text shown in capitals is written in sentence case and uppercased with
  CSS, so screen readers don't spell it out.
- Information that's visible some other way, like a PDF icon, is added for
  screen readers as visually hidden text (`.visually-hidden`).
- A drawing that only decorates is `aria-hidden`; one that informs has a
  text alternative from the content JSON.
- A label in another language than the page carries `lang`.

## CSS

- The CSS follows CUBE CSS (cube.fyi): Composition, Utility, Block,
  Exception. The site has one stylesheet, `assets/styles.css`, with one
  layer per part and a `global` layer before them:
  `global, composition, utilities, blocks, exceptions`. A later layer wins
  over an earlier one.
  - `global`: tokens, fonts and defaults for plain elements.
  - `composition`: layout without looks, like `.page` and `.wrapper`. It
    places things and knows nothing about what they are.
  - `utilities`: a class that does one job, usable anywhere.
  - `blocks`: one component's own styles, like `.header`.
  - `exceptions`: a block in a different state, set with a data attribute.
- The styleguide's own styles are in `assets/styleguide.css`, loaded only
  on that page.
- A large block that only some pages show gets a stylesheet of its own,
  loaded by those pages, like `assets/hero-illustration.css`. Its rules sit
  in the same layers; `styles.css` declares their order.
- Flat CSS: one selector per rule, no nesting.
- Tokens are named by role (`--color-ink`, `--color-muted`), not by value.
- Font sizes are written in the block that uses them; there are no size
  tokens.
- Each colour token is `light-dark(light, dark)`. `data-theme` on `<html>`
  only switches `color-scheme`.
- Spacing uses the `--space-*` scale. A value from a design that falls
  between two steps rounds to the nearest one.
- The section gap (`--space-section`) goes below a section, set once in
  `composition` for every section of a page. The last section's gap keeps
  the footer at its distance; the footer adds none of its own.
- Plain elements, links and the focus ring among them, get their look in
  `global`. A block changes it only where the design does, and only the
  part that differs, as the header does with its hover-only underline.
- A utility class is added when a second place needs it, not before.
- The motif bar is the `.motif` utility. It draws the bar and puts it in
  front of the element's text, with one gap everywhere. A block that has its
  own display (like a header link's `inline-flex`) keeps it.
- A component responds to the space it gets: container queries, with a
  media query only where a container query can't do the job.
- A component is its own container: its root element is the query
  container, and an inner element holds the layout, because a container
  query can't restyle the container itself. A component never relies on its
  parent being a container.
- Blocks use BEM names (`.header__nav`). A client component is styled by its
  tag name (`theme-toggle`).
- An attribute a component sets on itself to work is styled in `blocks`. A
  variation someone chooses in the markup is styled in `exceptions`.
- A block's variant is a `data-variant` attribute, styled in `exceptions`.
  The block's own styles are its default look, as with `.button`.

## Single or multiple

A thing is either single or any number. Where a design shows two or three of
something, the code handles any number: one link per language, one toggle
per header.

A fixed number above one is built the same way: the any-number setup, with
a hard cap on top. The exception is when another approach is so much
simpler, or so much less work, that it justifies itself. What happens when
the cap is exceeded is decided per case.

## Styleguide

- `/styleguide/` shows every building block in every state, with example
  content instead of site content.
- A step that adds or changes a block updates the styleguide in the same
  step.
- Tokens and font faces are read from the stylesheet, so the page can't
  drift from it.

## Formatting

- Lines wrap at 80 columns, with a tab counting as 2. Long data, like an SVG
  path, may stay long.
- Indentation follows `.editorconfig`.
- No final newline, unless a tool needs one.