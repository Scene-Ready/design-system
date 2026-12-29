# @scene-ready/design-system

The Scene Ready design system — canonical CSS tokens, brand assets, and usage spec for Fire, EMS, and Search & Rescue software at [sceneready.tech](https://sceneready.tech).

This package ships:

- **`tokens.css`** — design tokens as CSS custom properties (primitives + semantic aliases, with built-in dark mode that follows the OS, or `data-theme` when set).
- **`tailwind.css`** — a Tailwind CSS v4 theme that maps Tailwind's colours, fonts, sizes, radii, shadows, easing and z-index layers onto the tokens, so an app's utilities read `tokens.css` instead of copied values, plus the §9.2 component classes (`btn-primary`, `field-input`, `modal-panel` …).
- **`fonts/` — Barlow, Barlow Condensed and JetBrains Mono as self-hosted woff2 files with `fonts.css`. No app loads fonts from Google.
- **`assets/`** — official logo SVGs (standard + reversed for dark backgrounds), app icon, and favicon.
- **`BRANDING.md`** — the full design system specification (color, typography, spacing, components, accessibility).
- **`./emails`** — themed email wrappers (`wrapSimpleMessage`, `wrapIncidentAlert`, `wrapDigest`) for transactional, incident, and digest emails. See [`emails/README.md`](./emails/README.md).

`tokens.css`, fonts and assets are published as static files — no build step. The `scene-ready-brand-assets` command is a dependency-free Node script; `scene-ready-dev-icons` needs `@resvg/resvg-js` in the app. The email wrappers are the only JavaScript code. Their MJML is compiled when the package is built, so they have no runtime dependencies and run in a Cloudflare Worker — see [Themed emails](#themed-emails).

## Install

Pin a release tag through GitHub's tarball URL. It needs no git, SSH key or `insteadOf` rule in CI:

```json
{
  "dependencies": {
    "@scene-ready/design-system": "https://codeload.github.com/Scene-Ready/design-system/tar.gz/refs/tags/v0.34.0"
  }
}
```

## Use

### Tokens

Import once at the application root, before any component styles:

```css
@import "@scene-ready/design-system/tokens.css";
```

Or from a JS/TS entry point (Vite, webpack, Next.js, etc.):

```js
import "@scene-ready/design-system/tokens.css";
```

Then reference the tokens in your component CSS — never hardcode hex codes or pixel values:

```css
.card {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
}
```

**Prefer semantic aliases** (`--bg-card`, `--text-primary`, `--border`, `--accent`, `--success-fg`) over primitives (`--navy-700`, `--gray-50`) whenever a value should change between light and dark mode.

### Tailwind

Apps on Tailwind CSS v4 import the theme after Tailwind and the tokens, and keep no brand values of their own:

```css
@import "tailwindcss";
@import "@scene-ready/design-system/tokens.css";
@import "@scene-ready/design-system/tailwind.css";
```

Every mapped utility compiles to a `var()` of its token (`bg-navy-700` is `background-color: var(--navy-700)`), so a token change reaches every app on its next build with nothing to edit. Colours are also emitted as Tailwind's usual variables (`--color-navy-700: var(--navy-700)`), so `var(--color-…)` in arbitrary values and inline styles keeps working. Opacity modifiers (`bg-navy-700/50`) work through `color-mix()`; browsers without it (Safari before 16.2, Chrome before 111) show the colour fully opaque. `white` is left as Tailwind's own `#fff`, which equals `--white`, so `bg-white/50` keeps Tailwind's fallback.

| Utilities | Token |
|---|---|
| `navy-50`…`navy-950`, `red-50`…`red-900`, `gray-50`…`gray-900` | the primitives of the same name (`navy-200` is the dark navy mark) |
| `success`, `success-bg`, `success-light`, `success-dark` (and `warning`, `danger`, `info`; `success-pale`, `danger-pale`, `info-pale`) | status primitives, light-mode values. For dots and icons use `-mark`; for status text, `-fg` |
| `bg-page`, `bg-card`, `bg-elevated`, `bg-sidebar`, `bg-input`, `bg-hover`, `bg-disabled`, `bg-input-disabled`, `bg-secondary-fill`, `bg-secondary-fill-hover` | `--bg-*` |
| `bg-overlay` | `--overlay`: modal and drawer backdrops (`backdrop:bg-overlay` on a `<dialog>`). Use it, not `bg-black/50`, which a palette reset removes |
| `text-primary`, `text-secondary`, `text-secondary-elevated`, `text-secondary-on-status`, `text-tertiary`, `text-inverse`, `text-brand`, `text-brand-hover`, `text-disabled-fg` | `--text-*` (`hover:text-brand-hover` is a brand link's hover) |
| `border-border`, `border-input`, `border-secondary` | `--border`, `--border-input`, `--border-secondary` (the secondary button's border) |
| `bg-secondary`, `bg-brand`, `text-disabled`, `text-accent`, `text-accent-elevated` | `--bg-secondary`, `--navy-mark`, `--text-disabled`, `--text-accent`, `--text-accent-elevated` (links in menus, popovers and modals): a name shared by several properties reads the right token for each. The longer names (`border-border-input`, `bg-secondary-fill`, `text-disabled-fg`, `text-accent-fg`) still work |
| `accent`, `accent-hover`, `danger-hover`, `focus-ring` | the same names (`accent` is the fill: buttons, active bars) |
| `accent-fg`, `accent-fg-hover` | `--text-accent`, `--text-accent-hover`: red text and links, and a red link's hover (`hover:text-accent-fg-hover`). `text-accent` reads the same token |
| `success-fg`, `success-surface`, `success-mark` (and `warning`, `danger`, `info`, `neutral`) | mode-aware status: text, tint, and dots/bars/icons |
| `brand-surface`, `brand-mark` | the Brand status (ON SCENE): `bg-brand-surface text-brand`, dot `bg-brand-mark` |
| `navy-mark` | `--navy-mark`: brand marks with no status (progress bars, timeline dots and rails, step indicators): `bg-navy-mark`, `border-navy-mark`. Navy 700, Navy 200 in dark. `bg-brand` is the same. Not `brand-mark` (the red ON SCENE dot) |
| `font-sans`, `font-condensed`, `font-mono`; `text-xs`…`text-5xl` | type tokens; each size sets its §5.3 line height (`--leading-*`) |
| `tracking-caps`, `tracking-eyebrow` | `--tracking-*`: letter-spacing for uppercase text (Tailwind's `tracking-wide` … stay available; don't use them for caps) |
| `rounded-none`…`rounded-full`, `shadow-sm`…`shadow-2xl`, `ease-out`, `ease-in-out` | the same names |
| `z-dropdown`, `z-header`, `z-overlay`, `z-modal`, `z-toast` | `--z-*`: the layering order (BRANDING §9.3). A sticky, blurred or translucent top bar takes `z-header` itself, not only its menus; a second sticky bar sits below it |

The semantic utilities in the middle rows switch with the theme (see [Dark mode](#dark-mode)), so components that use them need no `dark:` variants. The primitives don't switch. The theme declares the `dark:` variant with the same rule as the tokens; don't declare your own `@custom-variant dark`.

The red and gray scales replace Tailwind's: only the brand steps compile, so `bg-red-600` produces no CSS. The brand grays differ from Tailwind's at 500 (`#8B95A5`, the dark input and secondary button border) and 600 (`#646C79`, secondary text), and add 550 (`#7D8696`, the light input border and tertiary text) and 650 (`#4B5563`, neutral status text). Tailwind's other palettes stay available; to switch them off as well, add `@theme { --color-*: initial; }` before the import.

Spacing needs no mapping: Tailwind's `0.25rem` step equals `--space-1`, so `p-4` is `--space-4`. Durations and layout sizes have no Tailwind namespace; use them as arbitrary values: `duration-(--duration-fast)`, `w-(--sidebar-width)`.

### Components

`tailwind.css` also defines the [BRANDING.md §9.2](./BRANDING.md#92-components) components as Tailwind utilities, so every app shares one implementation of the specs. They compile only when an app uses them, and need no import beyond the one above.

| Classes | Element |
|---|---|
| `btn-primary`, `btn-secondary`, `btn-outline`, `btn-ghost`, `btn-danger`, `btn-danger-confirm` | a button (or a link styled as one). A variant alone is md. `btn-danger` is outlined and starts a destructive action; `btn-danger-confirm` is solid and finishes it. `aria-busy="true"` shows a spinner |
| `btn-sm`, `btn-md`, `btn-lg` | the button size, next to a variant: `btn-outline btn-sm` |
| `field-label` | an input's label (switches to `--text-secondary-elevated` inside a `modal-panel`) |
| `field-input` (+ `field-sm` for 32px, `field-lg` for 48px) | `<input>`, `<select>` or `<textarea>`. Set `aria-invalid="true"` for the error state. `field-sm` is for dense desktop tables, not forms |
| `field-file` | `<input type="file">`; its picker button is an md `btn-outline`. Use it instead of `file:btn-outline`, which compiles without its hover and disabled rules |
| `field-error` | the error message below an input, with its icon |
| `field-help` | help text below an input |
| `field-choice`, `field-check` | the label around a checkbox or radio button, and the `<input>` itself |
| `modal-backdrop` | the fixed overlay; it centers the panel inside it |
| `modal-panel` (+ `modal-sm`, `modal-md`, `modal-lg`) | the panel; md alone. On a `<dialog>` opened with `showModal()`, its `::backdrop` takes the overlay, so no `modal-backdrop` is needed, and its `margin: auto` keeps the dialog centred (preflight removes the browser's), so no `m-auto` is needed |
| `modal-header`, `modal-footer` | the panel's header and footer; they run edge to edge and stay in view while the panel scrolls |
| `card`, `card-header`, `card-footer` | a card and its optional header and footer |
| `card-interactive` | in place of `card`, on a link or button |
| `segmented`, `segmented-item` | a segmented control: the group and each `<button>` in it. An item is selected by `aria-pressed="true"`, `aria-checked="true"` or `data-state="on"` |
| `segmented-grid` | add to `segmented` to lay the items out as a grid: `segmented segmented-grid grid-cols-3`. No `!` needed |
| `switch` | `<button role="switch" aria-checked>` or `<input type="checkbox" role="switch">`; on when `aria-checked="true"` or checked. Put its label beside it |
| `count`, `count-info`, `count-warning`, `count-danger` | a count on a tab, nav item or outline or ghost button; `count` is neutral, `count-danger` is solid. Above 99, show `99+` |
| `status-success`, `status-warning`, `status-danger`, `status-info`, `status-neutral`, `status-brand` | a status badge ([§7](./BRANDING.md#7-status-language)), dot included |
| `status-lg` | beside a tone, on boards: `status-brand status-lg`, a 16px label in a 32px pill |
| `banner-success` … `banner-neutral` | a notice in the page: an icon, then the text |
| `toast-region`, `toast-success` … `toast-info` | the one container for toasts, and a toast. While a `<dialog>` is open the region must be inside it ([Toasts over a dialog](#toasts-over-a-dialog)) |
| `spinner`, `skeleton` | loading |
| `on-navy` | navy chrome (sidebar, navy bars): buttons, checkboxes, switches and the focus ring inside show on navy in light mode too. A light surface in it, such as a menu, keeps the page's theme |
| `env-strip`, `env-chip` | non-prod only ([§9.8](./BRANDING.md#98-environment-marking)): the hazard strip pinned across the top of the viewport, on an empty `aria-hidden` element, and the `LOCAL` / `DEV` label beside the app's name. See [Marking a non-prod environment](#marking-a-non-prod-environment) |

```html
<div class="modal-backdrop">
  <div class="modal-panel modal-sm" role="dialog" aria-modal="true" aria-labelledby="remove-title">
    <div class="modal-header">
      <h2 id="remove-title">Remove crew member</h2>
      <button class="btn-ghost btn-sm" aria-label="Close"><svg class="size-5">…</svg></button>
    </div>
    <label class="field-label" for="reason">Reason</label>
    <input id="reason" class="field-input" aria-invalid="true" aria-describedby="reason-error" />
    <p id="reason-error" class="field-error"><svg>…</svg>Enter a reason for the crew record.</p>
    <div class="modal-footer">
      <button class="btn-outline">Cancel</button>
      <button class="btn-danger-confirm">Remove</button>
    </div>
  </div>
</div>
```

- **Theme**: each class reads semantic tokens only, so it follows light and dark with no `dark:` utilities.
- **States**: interactive classes carry the §9.5 focus ring on `:focus-visible`, a pressed state, hover only where the pointer can hover, a disabled state (`disabled`, or `aria-disabled="true"` on a button-styled link, which must also drop its `href`: the class stops clicks, not Enter), and no transitions under `prefers-reduced-motion`. A modal enters with fade and scale, and appears at once under reduced motion.
- **Touch targets**: wherever any input is touch (`any-pointer: coarse`) the hit area of a button, a segmented item or a switch grows to 44×44px around it; its visible size stays as §9.2 sets it (§6), except in a `segmented-grid`, whose items grow to 44px tall so their hit areas can't overlap. An input can't carry that hit area, so always give it a visible `field-label` tied to it (`for`, or wrapping it): tapping the label focuses the input.
- **Icons**: icons in a button or `field-error` are 16px (§6); a utility on the icon overrides it, as for the modal's 20px close X (`size-5`).
- **Adding to them**: utilities and variants still apply on top, and win over a variant or panel class: `btn-primary w-full`, `modal-panel max-w-(--modal-width-lg)`, `md:btn-lg`. Don't pair a size class with a utility for the same property (`modal-sm max-w-lg`): pick one.
- **Not here**: behaviour. Focus trapping, Escape to close and scroll locking stay in the app (a `<dialog>` with `showModal()` gives you the first two). The design system ships no React components ([ADR 0002](./docs/adr/0002-component-classes-in-tailwind-css.md)).

#### Field size

`data-density="field"` on `<html>`, or on one screen, makes every control inside glove-sized: md buttons and inputs go from 40 to 56px, sm from 32 to 48px, with larger labels, checkboxes, switches and status badges. No class changes. `data-density="standard"` inside it puts a dense table back. See [BRANDING.md §9.2](./BRANDING.md#92-components).

#### Toasts over a dialog

`showModal()` makes everything outside the dialog inert, so a toast out there can't be clicked, tabbed to or read by a screen reader; `popover="manual"` doesn't change that. Move the region into the dialog while it is open:

```js
const region = document.querySelector(".toast-region");
const home = region.parentElement;

dialog.showModal();
dialog.append(region);
dialog.addEventListener("close", () => home.append(region), { once: true });
```

In React, portal the toasts into the open dialog's element, or `document.body` when none is open. A `modal-backdrop` `<div>` needs none of this.

### Dark mode

The semantic aliases, and Tailwind's `dark:` utilities, follow the OS color scheme unless `data-theme` says otherwise:

| `<html>` | Result |
|---|---|
| no `data-theme` | follows the OS (`prefers-color-scheme`) |
| `data-theme="dark"` | dark (also works on any element, for a dark region) |
| `data-theme="light"` | light |

- **An app with a theme setting** sets `data-theme` to the resolved `light` or `dark`, and nothing for System. Set it before first paint.
- **An app that follows the OS** sets nothing.
- **An app with no dark mode must pin `<html data-theme="light">`**, or it turns dark on dark-mode machines.

See [BRANDING.md §9.4](./BRANDING.md#94-dark-mode) and [ADR 0001](./docs/adr/0001-follow-the-os-theme.md).

#### Upgrading to 0.8.0

Before 0.8.0 the tokens stayed light unless `data-theme="dark"` was set. They now follow the OS. On upgrade:

- **No dark mode?** Add `data-theme="light"` to `<html>`, or the app goes dark on dark-mode machines.
- **Declared your own `@custom-variant dark`?** Remove it; `tailwind.css` declares it now.
- **Using a `.dark` class or `light-dark()`?** Switch to `data-theme`, or nothing to follow the OS.

### Favicons, fonts and other fixed-URL brand files

Browsers ask for `/favicon.ico` by itself, and `<link>` tags need stable URLs, so these files must sit in the app's static root. Don't commit copies. Copy them at build time with the package's command:

```json
{
  "scripts": {
    "predev": "scene-ready-brand-assets public",
    "prebuild": "scene-ready-brand-assets public"
  }
}
```

`scene-ready-brand-assets <dir>` copies all ten files below, flat, into `<dir>` (less any named with `--skip`), replaces `<dir>/fonts/` with the package's fonts, and exits non-zero if anything is missing from the package. Gitignore them in the app:

```gitignore
public/favicon.ico
public/scene-ready-*.svg
public/scene-ready-*.png
public/fonts/
```

Every app's `<head>` uses the same block:

```html
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/svg+xml" href="/scene-ready-favicon.svg" />
<link rel="apple-touch-icon" href="/scene-ready-appicon.svg" />
<link rel="stylesheet" href="/fonts/fonts.css" />
```

Product icons (`product-icon.svg`, a product's own `favicon.ico`) stay in their app and stay committed. An app that ships its own `favicon.ico` in the same folder leaves the parent one out with `--skip`, which can be repeated:

```sh
scene-ready-brand-assets public --skip favicon.ico
```

and gitignores only `public/scene-ready-*.svg`.

### Marking a non-prod environment

[BRANDING.md §9.8](./BRANDING.md#98-environment-marking) says what every environment but prod shows: a `DEV · ` / `LOCAL · ` title prefix, ringed icons, a `#FBBF24` `theme-color`, `env-strip` and `env-chip`. The icons come from a second command, run beside the first:

```json
{
  "scripts": {
    "predev": "scene-ready-brand-assets public && scene-ready-dev-icons public",
    "prebuild": "scene-ready-brand-assets public && scene-ready-dev-icons public"
  },
  "devDependencies": { "@resvg/resvg-js": "^2.6.2" }
}
```

`scene-ready-dev-icons <dir>` rings `<dir>/product-icon.svg` (or the parent favicon, in an app with no product icon) and writes `<dir>/dev-icons/`: the ringed SVG, a `favicon.ico` (16–64px), and a ringed copy of every `product-icon-*.png` in `<dir>` at that PNG's size; a maskable PNG keeps the ring inside the safe zone. `--icon <svg>` names another icon. It replaces `dev-icons/` whole each run; gitignore it:

```gitignore
public/dev-icons/
```

The HTML and the manifest keep their icon URLs. Outside prod the Worker answers those URLs from `dev-icons/`, so tabs, bookmarks and home-screen icons all pick up the ring. Add the icon paths to `assets.run_worker_first` in `wrangler.jsonc` so the Worker sees them, then:

```ts
const ICONS = /^\/(favicon\.ico|product-icon[\w-]*\.(svg|png)|scene-ready-favicon\.svg)$/;
if (env.ENVIRONMENT !== "prod" && ICONS.test(url.pathname)) {
  return env.ASSETS.fetch(new URL(`/dev-icons${url.pathname}`, url));
}
```

### Fonts

`/fonts/fonts.css` declares Barlow (400–800), Barlow Condensed (400–700) and JetBrains Mono (400, 500), the families `--font-sans`, `--font-condensed` and `--font-mono` name. Each weight has a Latin and a Latin Extended file; the browser downloads only the weights and subsets a page actually renders, so shipping all of them costs nothing at runtime. A bundled app can import the stylesheet instead of linking it; its URLs are relative, so the bundler picks up and fingerprints the files:

```js
import "@scene-ready/design-system/fonts.css";
```

Don't load these families from Google Fonts or another CDN: it adds a third-party request and breaks the app offline. With fonts served from the app's own origin, a Content Security Policy needs only `font-src 'self'`. An app that works offline should add `/fonts/*.woff2` to its service worker's precache.

`fonts/` also holds Barlow Italic 400 (`barlow-*-400-italic.woff2`), which `fonts.css` doesn't declare: geo builds the basemap's italic label glyphs from it, and the UI never uses italics.

The files come from the pinned Fontsource packages (SIL OFL 1.1; licences in `fonts/*-OFL.txt`). To add a weight, edit `FAMILIES` in `scripts/vendor-fonts.mjs`, run `npm run vendor-fonts`, and commit `fonts/`.

Transactional emails are the exception: email clients fetch fonts over the network anyway, so the email wrappers still name Google Fonts.

### Logo assets in UI

To show a mark in a component, import it so the bundler fingerprints it:

```js
import brandmark from "@scene-ready/design-system/assets/scene-ready-brandmark.svg";
```

Available files in `assets/`:

- `scene-ready-brandmark.svg` / `-reversed.svg`: full wordmark
- `scene-ready-brandmark.png` / `-reversed.png`: the same at 480×240, for email, where SVG doesn't render. An app serving them (via `scene-ready-brand-assets`) gives emails built by hand a URL to use
- `scene-ready-email-header.png`: the reversed wordmark on solid navy at 576×192, for the email wrappers' `logoUrl`
- `scene-ready-icon.svg` / `-reversed.svg`: icon mark
- `scene-ready-appicon.svg`: square app icon
- `scene-ready-favicon.svg` / `favicon.ico`: favicon

Use `-reversed` variants on dark backgrounds.

### Themed emails

The email wrappers need nothing besides this package, and run in a Cloudflare Worker or in Node:

```js
import { wrapSimpleMessage } from "@scene-ready/design-system";

const html = wrapSimpleMessage({
  subject: "Reset your Scene Ready password",
  headline: "Reset your password",
  body: "We received a request to reset your password.",
  cta: { label: "Reset Password", url: "https://auth.sceneready.app/reset?t=..." },
});
```

Three wrappers are available — `wrapSimpleMessage`, `wrapIncidentAlert`, `wrapDigest` — each returning a complete HTML document string. Light + dark themes activate automatically via `prefers-color-scheme`. Pass plain text: the wrappers escape it and validate URLs. See [`emails/README.md`](./emails/README.md) for full API and dark-mode client matrix.

## Upgrading to 0.34.0

- **Links in menus, popovers, dropdowns, modals and toasts**: use `--text-accent-elevated` (`text-accent-elevated`), not `--text-accent`. Red 300 fails AA on a highlighted dark menu item.
- Red 300 is a shade lighter (`#F3929F`), so dark-mode accent links pass 4.5:1 on elevated surfaces at rest. Nothing to change unless an app hardcodes `#F28C9A`.
- The email footer's support link defaults to `support@sceneready.app`.
- BRANDING.md now says which titles take Title Case, which small words stay lowercase, and what stays in sentence case (Voice, Mechanics). Labels in apps don't change with the release; bring them in line as you touch them.

## Upgrading to 0.33.0

- **Emails open with the reversed logo on a navy panel, in light and dark.** Gmail darkens an email but doesn't switch its logo, so the navy one was unreadable there. Pass your hosted copy of the new `scene-ready-email-header.png` as `logoUrl`, and remove `logoDarkUrl`. Don't keep `scene-ready-brandmark.png` as `logoUrl`: it's navy on transparent, so it would vanish on the panel.
- New: `reason`, the footer's why-you-got-this line, for an email to someone who may have no account.
- `scene-ready-brand-assets` copies the new file too. Nothing else changes for apps that send no email.

## Upgrading to 0.32.0

- `on-navy` now styles the buttons, checkboxes, switches and labels in it for navy. Remove colour overrides an app added to make them show there.
- New: `status-lg`, for boards. Under `data-density="field"` every badge is that size, so check the width of status columns.

## Upgrading to 0.31.0

- **Toasts over a `<dialog>`**: move the `toast-region` into the dialog while it is open. The `popover="manual"` advice was wrong: those toasts show but can't be used.
- Modal and card footers wrap when their buttons don't fit. A footer that puts something at its start (`justify-between`, `mr-auto`) still works.
- Phone toasts sit below the header, not at the bottom, while a modal is open.
- New: `data-density="field"` for glove-sized controls. Nothing changes without it.
- Underline links in running text (BRANDING.md §5.5).

## Upgrading to 0.30.0

- **`btn-danger` is now outlined.** Change the button that finishes a destructive action, and any emergency action that must stand out (Mayday), to `btn-danger-confirm`.
- **`aria-busy="true"` on a button now draws a spinner.** Remove the app's own spinner from it.
- **Focus rings on a navy sidebar or bar** need `on-navy` on that element.
- **`--space-*` are in rem.** Nothing changes at the default font size; code that parses the px values must convert.
- `card-header` and `card-footer` are flex rows: wrap a stacked title and subtitle in one element.
- `field-input` placeholders are `--text-secondary`; disabled controls and the dark focus ring changed colour.
- The incident email puts the status strip first, its buttons above the facts, and the logo last.

## Versioning

This package is consumed via git, not the npm registry. Versions are tracked as git tags (`vX.Y.Z`) on this repo. Merging a version bump to `main` cuts the release: the Release workflow tags `vX.Y.Z` and publishes a GitHub release. Then bump each app's pin by hand.

Always pin to a tag in your `package.json` rather than tracking `main` — token changes can be visually breaking even when they're technically backwards-compatible CSS.

## Spec

See [`BRANDING.md`](./BRANDING.md) for the full design system specification: color palette, typography scale, spacing, component specs, dark-mode mapping, voice rules, and accessibility requirements.

## Contributing

When changing a token value:

1. Update `tokens.css` (the canonical source). Edit dark values in `[data-theme='dark']` only, then run `npm run sync-dark` to regenerate the `prefers-color-scheme` block.
2. Update any per-section table in `BRANDING.md` that quotes the value inline (the doc and the file must agree).
3. Run `npm run demo` and open `dist/demo/index.html` to see every component class and state, an app screen and the sample emails, in light or dark.
4. When adding, renaming or removing a token, update `tailwind.css` to match, and `emails/tokens.js` (email clients can't read CSS variables). After changing `emails/tokens.js`, run `npm run build:emails` to recompile the email pieces. Then run `npm run check`. It fails if `tailwind.css` (theme or component classes) points at a token `tokens.css` doesn't define, if a component class compiles to anything but tokens, if a token pairing falls below its WCAG contrast minimum in either mode, or if a ratio in `BRANDING.md`'s contrast table doesn't match its colors, or if `emails/compiled.js` is out of date.
5. If you touch a logo SVG, update the matching file in `assets/` and the inline SVG block in `BRANDING.md` together.
6. Bump `version` in `package.json`, and the version in the install examples here and in `emails/README.md` (`npm run check` compares them). Merging to `main` tags and releases it, so consumers can pin to it.
