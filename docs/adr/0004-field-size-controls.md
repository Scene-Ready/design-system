# ADR 0004: Glove-sized controls as a setting

- **Status:** Accepted
- **Date:** 2026-12-25
- **Release:** v0.31.0 (minor)
- **Extends:** [ADR 0002](./0002-component-classes-in-tailwind-css.md), [ADR 0003](./0003-interaction-states.md)

## Context

BRANDING.md's first principle is that people use our work in gloves and in moving cabs. Controls are 40px, or 32px small. On touch their hit area reaches 44px, but nobody can see that, so a gloved user aims at the small shape. The same apps have dense desktop screens, such as schedules and rosters, that need the 40px size.

## Decision

- `data-density="field"` on `<html>`, or on any element, makes every component class inside it larger: 48, 56 and 64px buttons and inputs, 48px segmented items, 28px checkboxes, 56x32 switches, and 16px button labels.
- The classes read their size from tokens (`--control-*`, `--check-size`, `--switch-thumb`), and the attribute changes the tokens. An app changes one attribute, not its classes.
- `data-density="standard"` restores the defaults inside a field-size screen.
- The default stays 40px.
- Since v0.32.0 the status badge grows too (`--status-*`). `status-lg` gives the same size without the setting, for boards.

## Alternatives considered

- **48px everywhere.** Simplest, but it makes every desktop table and toolbar taller for people who don't wear gloves.
- **Telling apps to use `btn-lg` and `field-lg` on response screens.** Prose drifts, it misses switches, checkboxes and segmented items, and it can't be a user setting.
- **Following `any-pointer: coarse`.** A phone in the station is touch too, and gloves aren't something CSS can detect.
