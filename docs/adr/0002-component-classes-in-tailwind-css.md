# ADR 0002: Ship the §9.2 components as Tailwind classes, not React components

- **Status:** Accepted
- **Date:** 2026-12-06
- **Issue:** [design-system#29](https://github.com/Scene-Ready/design-system/issues/29)
- **Release:** v0.16.0 (minor)
- **Reverses, in part:** the rule from feedback spec 002's design review (2026-11-08) that the design system ships tokens, assets and email wrappers only

## Context

Until v0.15.0 the design system shipped tokens, the Tailwind theme, fonts, assets and the email wrappers. Components were prose: each app read the BRANDING.md §9.2 tables and wrote its own Tailwind class strings. By 2026-12-04 they had drifted. No app's base modal matched §9.2. scene-ready-app's overlay was 40% black and its panel had no dark mode. scenario-prep's panel used primitives with `dark:` overrides. rigprep-sim's panel read an alias of its own (`--surface-card`), at a smaller radius and padding. Two of the three had close buttons well under the 44px touch target.

All three, and commons' `FeedbackDialog`, import `@scene-ready/design-system/tailwind.css` on Tailwind v4, so a class defined there reaches each of them with no new import.

## Decision

`tailwind.css` defines the §9.2 buttons, form inputs, modals and cards as Tailwind v4 `@utility` classes: `btn-primary` … `btn-danger` with `btn-sm` / `btn-md` / `btn-lg`; `field-label`, `field-input` (+ `field-lg`), `field-error`; `modal-backdrop`, `modal-panel` with `modal-sm` / `modal-md` / `modal-lg`, `modal-header`, `modal-footer`; `card`, `card-header`, `card-footer`.

- **Tokens only.** Each class reads semantic tokens, so it follows the theme with no `dark:` variant. Sizes are tokens too: heights are spacing steps (32/40/48px are `--space-8/10/12`), and the modal widths became layout tokens (`--modal-width-sm/md/lg`). The only literals are stroke widths, written as §9.5 writes them, and the 44px touch target.
- **States built in.** Every interactive class has the §9.5 focus ring on `:focus-visible`, a disabled state, and no transitions under `prefers-reduced-motion`. Buttons grow a 44×44px hit area on touch screens without changing their visible size, as §6 asks; an input relies on its required label for that.
- **Classes, not behaviour.** Focus trapping, Escape to close and scroll locking stay in each app. **React components stay out of the design system**: the apps differ in framework (React, Vue, plain HTML in Hugo) and the cost of a component library, its peer dependencies and its release cadence falls on one maintainer.
- **Apps stay in charge.** A variant alone is md. Tailwind sorts a utility with fewer declarations after one with more, so size classes and app utilities follow the variant and panel classes in the CSS: `btn-primary btn-sm`, `btn-primary w-full` and `modal-panel max-w-(--modal-width-lg)` work as written, and variants (`md:btn-lg`) apply too. Two one-line classes setting the same property (`modal-sm max-w-lg`) sort by name; use one or the other.
- **Checked.** `npm run check` compiles each class in a Tailwind v4 fixture and fails if it emits a value that isn't a token (beyond the literals above), if an interactive class lacks its focus, disabled or reduced-motion state, or if `tailwind.css` reads a token `tokens.css` doesn't define.

## Consequences

- A §9.2 change is made once, in `tailwind.css`, and reaches each app when it bumps its pin.
- The design system now holds styling code beyond values, so changes to `tailwind.css` can restyle apps visibly; they ship as minor releases while pre-1.0, like token changes.
- `tailwindcss` and `@tailwindcss/node` become dev dependencies, for the fixture test.
- Apps not on Tailwind (the Hugo homepage, email) keep following the §9.2 tables.
- Follow-ups: commons `FeedbackDialog` (commons#51), then scene-ready-app, scenario-prep and rigprep-sim move their modals, buttons and inputs onto the classes; rigprep-sim drops `--surface-card` and `--border-default`.

## Alternatives considered

- **React components in the design system.** One implementation of behaviour too, but it ties the package to React, adds runtime dependencies to a package that has almost none, and still leaves Vue and Hugo apps with the tables.
- **A plain CSS file of `.btn-primary` classes.** Works without Tailwind, but the classes would sit outside Tailwind's layers and ordering, so `w-full` or `hover:` on top could lose to them, and every app would ship every class whether used or not. `@utility` classes compile only when used and take variants.
- **Keep the tables only, and audit apps.** That is what drifted.
