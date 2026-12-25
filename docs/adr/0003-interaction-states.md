# ADR 0003: Outlined danger buttons, a neutral focus ring, and states for touch

- **Status:** Accepted
- **Date:** 2026-12-25
- **Release:** v0.30.0 (minor)
- **Extends:** [ADR 0002](./0002-component-classes-in-tailwind-css.md)
- **Reverses, in part:** design-system#56 (placeholders at 3:1)

## Context

A design critique of v0.29.0 found the system strict about contrast at rest and weak once someone interacts with it. Measured in Chromium:

- The primary button (Red 700) and the danger button (`#DC2626`) were 1.2:1 apart, with the same shape and weight.
- The dark focus ring (Red 300) was 1.2:1 from the input error border, and the light ring was 1.4:1 on the navy sidebar.
- Hovering an outline button in a dark modal gave it the panel's own colour, border included.
- Nothing showed a press or a pending action, and hover stuck after a tap.
- 44px hit areas on a 36px pitch overlapped in `segmented-grid`: a tap at the bottom edge of one incident type picked the one below.
- The switch vanished in forced colors.

## Decision

- **Red stays the primary; danger differs by form.** `btn-danger` is outlined. `btn-danger-confirm` is solid, for the last step of a destructive action and for emergency actions such as Mayday.
- **The focus ring is neutral on navy**: Navy 100 in dark mode, and on navy chrome in both modes through the `on-navy` class.
- **Filled buttons carry a lifted border in dark mode** (`--border-accent`, `--border-danger`), as the secondary button already did.
- **Hover only where the pointer hovers, and a pressed state everywhere.** `aria-busy="true"` on a button shows that the action is running.
- **Touch means `any-pointer: coarse`**, so a vehicle laptop with a touchscreen counts. Grid items grow to 44px instead of overlapping.
- **Spacing tokens are in rem**, as Tailwind's steps are, so controls grow with the user's font size.
- **Placeholders are text**: `--text-secondary`, 4.5:1. WCAG has no exemption for them. `--text-tertiary` is decorative only.
- **Status badges, banners, toasts, checkboxes and loading become classes**, for ADR 0002's reason: apps drifted from prose.

## Consequences

- Every `btn-danger` in the apps becomes outlined when its pin moves; confirmations and Mayday must switch to `btn-danger-confirm` in the same change. Apps also add `on-navy` to their sidebars.
- `npm run check` covers the outline hover, the red fills, disabled labels and the focus ring on navy.
- Email buttons keep no dark border: many clients drop or recolor it.

## Alternatives considered

- **Navy as the everyday primary, red for danger only.** The clearest split, but it gives up the brand's red call to action and restyles every screen.
- **A required icon on danger buttons.** Smallest change, but shape and fill, seen first, would still match.
- **`data-theme="dark"` on the light-mode sidebar** for its focus ring. It also changes the sidebar's own colour, to Navy 950.
- **A larger "field" density.** Added in v0.31.0 ([ADR 0004](./0004-field-size-controls.md)). Left open here: `btn-lg` and `field-lg` exist, and hit areas already reach 44px.
