# Scene Ready — Brand Guide

> **Scope**: the brand for everything Scene Ready produces: web applications, marketing websites, email, printed documents, presentations and social media.
>
> **How to use it**: Part 1 (Foundation) applies everywhere. Part 2 (Media) applies the foundation to each kind of output. Part 3 (Reference) holds the tokens and assets to build from. This file, published in `@scene-ready/design-system`, is the only copy: products link to it (`node_modules/@scene-ready/design-system/BRANDING.md`) and keep no copy of their own. A product guide (such as RigPrep's `docs/branding.md`) may add product rules on top, but never contradicts this one.
>
> **Source of values**: [`tokens.css`](./tokens.css) is the canonical source for token values; this document is the canonical source for how to use them. When building UI, reference token names. Never hardcode hex codes or pixel values.

---

## Contents

**Part 1 — Foundation**
1. [Brand Identity](#1-brand-identity)
2. [Voice & Tone](#2-voice--tone)
3. [Logo](#3-logo)
4. [Color](#4-color)
5. [Typography](#5-typography)
6. [Iconography & Imagery](#6-iconography--imagery)
7. [Status Language](#7-status-language)
8. [Accessibility](#8-accessibility)

**Part 2 — Media**
9. [Web Applications](#9-web-applications)
10. [Marketing Websites](#10-marketing-websites)
11. [Email](#11-email)
12. [Printed Documents](#12-printed-documents)
13. [Presentations](#13-presentations)
14. [Social Media & Avatars](#14-social-media--avatars)
15. [Infographics](#15-infographics)

**Part 3 — Reference**
16. [Design Tokens](#16-design-tokens)
17. [Asset Inventory](#17-asset-inventory)
18. [Do's and Don'ts](#18-dos-and-donts)

---

# Part 1 — Foundation

## 1. Brand Identity

| | |
|---|---|
| **Company** | Scene Ready |
| **Tagline** | Prepared to Perform. |
| **Domains** | `sceneready.tech`: the company and marketing site. `sceneready.app`: the products (`platform.sceneready.app`, `auth.sceneready.app` …) |
| **Industries served** | Fire, EMS, Search & Rescue |
| **Product modules** | Plans, Crew, Gear, Comms |

### Name usage
- Write **Scene Ready**: two words, both capitalized. Never "SceneReady", "Scene-Ready", or "SR" in customer-facing copy.
- The wordmark is set in all caps (**SCENE READY**) with wide letter-spacing. Running text uses title case.
- Product names follow the parent name: "Scene Ready Scheduler", or just "Scheduler" once the context is clear.
- The tagline always ends with a period: **Prepared to Perform.** In the logo lockup, where it's set in all caps, drop the period: PREPARED TO PERFORM.

### Brand attributes
| We are… | …not |
|---|---|
| **Confident**: we speak with earned authority | Arrogant |
| **Direct**: clear, with no corporate fluff | Cold |
| **Mission-driven**: we equip people and don't lecture them | Preachy |
| **Professional**: serious tools with human warmth | Sterile |

### Design principles
1. **Built for the worst moment.** People use our work during emergencies, at night, in apparatus cabs, wearing gloves. Choose legibility, contrast and large targets over decoration.
2. **Navy leads, red points.** Navy carries the brand. Red is a pointer that says "act here" or "this matters". It is never wallpaper.
3. **State is never color alone.** Every status pairs color with text, and ideally an icon too. It has to survive grayscale printing, color blindness and sunlight glare.
4. **Speak the crew's language.** Use fire, EMS and SAR terms, not generic SaaS vocabulary.

---

## 2. Voice & Tone

### Core rules (all media)
- Use active voice and direct language.
- Use fire/EMS/SAR terms naturally: **Crew** not "Users", **Apparatus** not "Vehicle", **On Duty** not "Available", **Preplan**, **Incident**, **Station**, **Shift**.
- Avoid jargon from other industries: *stakeholders, synergy, circle back, leverage, bandwidth*.
- Never be playful about errors or risk: no "Oops!", "Uh oh!", "Whoops", or emoji in error states. This is software used during emergencies.
- Keep confirmations professional: "Preplan saved." not "Nice work! 🎉".
- Be specific and actionable: "Shift end time must be after start time." not "Invalid input."

### Tone by medium
| Medium | Tone | Example |
|---|---|---|
| App UI labels | Terse, imperative | "Save Preplan", "Assign Crew" |
| App errors | Specific cause and fix | "Certification expired on 3/14. Upload a renewal to restore this member to the roster." |
| Transactional email | Brief. Say what happened, what to do, and when it expires | "Click the button below to reset your password. This link expires in 1 hour." |
| Marketing web | Confident and outcome-focused, with short sentences | "Every crew. Every shift. Ready before the tones drop." |
| Print / training docs | Instructional and procedural, numbered steps | "1. Anchor the main line. 2. Confirm the edge protection." |
| Social | Direct and respectful of the work. Never exploit real incidents | "Congrats to the 40 members of Station 3 who completed rope ops certification this month." |

### Mechanics
- **Case**: Title Case for buttons, page titles and nav items. Sentence case for body text, helper text and email subject lines.
- **Numbers**: use numerals ("3 crews", "24-hour shift"). Use 24-hour time in operational contexts (`07:00`); 12-hour time is fine in marketing.
- **Dates**: use unambiguous formats in operational data (`2026-09-13` or `13 Sep 2026`). Avoid bare `9/13` in anything that gets exported or printed.
- **Emphasis**: use SemiBold or color. **Never italics** in UI. Italics are acceptable in long-form print for titles of publications only.
- **Abbreviations**: use industry-standard ones freely (EMS, SAR, OOS, HSEEP, NFPA, SCBA). Spell out others on first use.

---

## 3. Logo

### The Chevron Mark
A pair of upward-pointing chevrons, navy over red. They stand for forward motion, rank and readiness; chevrons are a familiar rank insignia in fire and EMS.

### Variants
| Variant | Description | Use for | Asset |
|---|---|---|---|
| **Parent lockup** | Chevron pair + "SCENE READY" wordmark + red rule + tagline | Website header, letterhead, cover pages, shared materials | `scene-ready-brandmark.svg` |
| **Parent lockup, reversed** | White upper chevron and wordmark, red lower chevron | Navy/dark backgrounds, dark photos | `scene-ready-brandmark-reversed.svg` |
| **Icon only** | Chevron pair, no text | App sidebars, patches, tight spaces | `scene-ready-icon.svg` / `-icon-reversed.svg` |
| **App icon** | Reversed chevrons on a navy rounded square (rx = 96/512) | iOS/Android/PWA icons, desktop shortcuts | `scene-ready-appicon.svg` |
| **Favicon / avatar** | Reversed chevrons on a navy circle | Browser tabs, social avatars | `scene-ready-favicon.svg`, `favicon.ico` |
| **Wordmark only** | "SCENE READY" text | Email signatures, tight horizontal spaces | Set in type (below) |
| **Technology mark** | Dual chevron with data nodes and connections | Software product family | Planned — no asset yet |
| **Training mark** | Triple stacked chevron + arrow | Training, certification, education | Planned — no asset yet |

### SVG icon mark (inline use)
This is the same artwork as `assets/scene-ready-icon.svg`; if one changes, change the other.

```svg
<svg viewBox="0 0 100 100">
  <path d="M 50 12 L 88 44 L 88 58 L 50 28 L 12 58 L 12 44 Z" fill="#1B2A4A"/>
  <path d="M 50 38 L 88 70 L 88 84 L 50 54 L 12 84 L 12 70 Z" fill="#C8102E"/>
</svg>
```

**Reversed (on dark backgrounds)**:
```svg
<svg viewBox="0 0 100 100">
  <path d="M 50 12 L 88 44 L 88 58 L 50 28 L 12 58 L 12 44 Z" fill="#FFFFFF"/>
  <path d="M 50 38 L 88 70 L 88 84 L 50 54 L 12 84 L 12 70 Z" fill="#C8102E"/>
</svg>
```

**The red chevron is always red**, in every variant, on every background. Only the upper chevron swaps between navy and white.

### Wordmark lockup
- Wordmark: Barlow **700**, all caps, letter-spacing ≈ 0.14em (5px at 36px), navy (or white when reversed).
- Rule: 1.5px Red 700 line under the wordmark, spanning about 60% of its width.
- Tagline: Barlow **400**, all caps, letter-spacing ≈ 0.27em (3px at 11px), Gray 400 (or white at 50% when reversed).
- The icon sits to the left of the wordmark; its height roughly spans the wordmark cap height plus the tagline.
- The text in the brandmark files is outlined (paths, not `<text>`), so the lockup renders the same in email clients, Office, print RIPs and design tools with no font installed.
- **Typeset wordmark** (where images are blocked or a lockup won't fit): Barlow Condensed 700, `--text-lg`–`--text-xl` (18–20px), letter-spacing `--tracking-eyebrow` (0.1em), uppercase, navy or white. The lockup's wider spacing (0.14em, 0.27em) is drawn into the artwork; text never copies it.

### Clear space and minimum size
| | Rule |
|---|---|
| Clear space | At least **the height of one chevron** on all sides |
| Full lockup, minimum | **160px** wide on screen / **40mm** in print |
| Icon only, minimum | **24px** on screen / **6mm** in print |
| Favicon | 16px (use `scene-ready-favicon.svg`; the navy disc keeps it legible) |

### Backgrounds
| Background | Use |
|---|---|
| White, Gray 50, Navy 50 | Standard mark |
| Navy 700 / Navy 900 / black | Reversed mark |
| Photography | Reversed mark, only over a **≥ 60% dark overlay** or a clearly dark, uncluttered area |
| Red, or any semantic color | ❌ Never. Put the mark on a white or navy panel instead |

### Misuse
Don't rotate, skew, stretch or re-proportion the mark. Don't recolor either chevron. Don't add drop shadows, glows, outlines, gradients or bevels. Don't place it on busy imagery. Don't rebuild it from other shapes.

---

## 4. Color

All values below live in [`tokens.css`](./tokens.css). Reference the token, not the hex.

### 4.1 Brand palette
| Token | Hex | RGB | Role |
|---|---|---|---|
| Navy 950 `--navy-950` | `#0A1220` | 10 18 32 | Dark-mode sidebar only |
| Navy 900 `--navy-900` | `#0F1A30` | 15 26 48 | Dark-mode page background, deepest surfaces |
| **Navy 700** ★ `--navy-700` | `#1B2A4A` | 27 42 74 | **Primary brand color**: headings, nav, sidebar, header bands |
| Navy 500 `--navy-500` | `#2A3F6A` | 42 63 106 | Focus rings (light), hover states, dark-mode elevated surfaces |
| Navy 300 `--navy-300` | `#4A6491` | 74 100 145 | Decorative accents, chart secondary; light-mode brand link hover |
| Navy 200 `--navy-200` | `#879AB8` | 135 154 184 | Dark-mode navy mark (`--navy-mark`): progress bars, timeline dots and rails |
| Navy 100 `--navy-100` | `#C5D0E0` | 197 208 224 | Tints, tag backgrounds, table zebra (print); dark-mode brand link hover |
| Navy 50 `--navy-50` | `#E8ECF2` | 232 236 242 | Subtle panels, callout backgrounds |
| Red 900 `--red-900` | `#9A0C24` | 154 12 36 | Primary button hover; light-mode accent link hover |
| **Red 700** ★ `--red-700` | `#C8102E` | 200 16 46 | **Brand accent**: primary buttons (both modes), active indicators, accent rules, light-mode links |
| Red 500 `--red-500` | `#E8334E` | 232 51 78 | Decorative accent on dark backgrounds; not for text or button fills |
| Red 300 `--red-300` | `#F28C9A` | 242 140 154 | Dark-mode links and accent text; dark-mode focus ring |
| Red 100 `--red-100` | `#FCE4E8` | 252 228 232 | Subtle red tint; dark-mode accent link hover |
| Red 50 `--red-50` | `#FFF1F3` | 255 241 243 | Barely-red tint |

### 4.2 Neutrals
| Token | Hex | Role |
|---|---|---|
| Gray 900 `--gray-900` | `#111827` | Primary text (light) |
| Gray 800 `--gray-800` | `#1F2937` | Bold secondary text |
| Gray 700 `--gray-700` | `#374151` | Emphasized secondary text |
| Gray 650 `--gray-650` | `#4B5563` | Neutral status text on tints; secondary text on status surfaces (light) |
| Gray 600 `--gray-600` | `#646C79` | Secondary text, labels, timestamps, icons (light) |
| Gray 550 `--gray-550` | `#7D8696` | Input borders, placeholders and decorative text (light): 3.5:1 on the page, **not for essential text** |
| Gray 500 `--gray-500` | `#8B95A5` | Input and secondary button borders (dark): 3.4:1 on elevated surfaces |
| Gray 400 `--gray-400` | `#9CA3AF` | Disabled text (light); secondary and tertiary text (dark) |
| Gray 300 `--gray-300` | `#D1D5DB` | Dividers; dark-mode neutral status text, and secondary text on elevated and status surfaces |
| Gray 200 `--gray-200` | `#E5E7EB` | Card borders, table dividers |
| Gray 100 `--gray-100` | `#F3F4F6` | Disabled backgrounds, alternate rows; dark-mode primary text |
| Gray 50 `--gray-50` | `#F9FAFB` | Page background (light) |
| White `--white` | `#FFFFFF` | Cards, inputs |

### 4.3 Semantic (status) colors
Status colors carry meaning; they are not decoration. Each status has four tones:

| Status | Base (dots, icons, borders) | Text, light (`-dark`) | Tint (`-bg`) | Lifted, dark (`-light`) | Text, dark | Meaning |
|---|---|---|---|---|---|---|
| Success | `#059669` | `#047857` | `#ECFDF5` | `#34D399` | `#6EE7B7` (`--success-pale`) | Saved, passed, current, on duty, in service |
| Warning | `#D97706` | `#B45309` | `#FFFBEB` | `#FBBF24` | `#FBBF24` | Expiring, maintenance due, conflict, responding |
| Danger | `#DC2626` | `#B91C1C` | `#FEF2F2` | `#F87171` | `#FCA5A5` (`--danger-pale`) | Failed, expired, error, out of service |
| Info | `#2563EB` | `#1D4ED8` | `#EFF6FF` | `#60A5FA` | `#93C5FD` (`--info-pale`) | New assignment, update, in training |
| Neutral | `#646C79` | `#4B5563` | `#F3F4F6` | `#9CA3AF` | `#D1D5DB` | Off duty, inactive, archived |

**For status text, use the mode-aware aliases** `--success-fg` … `--neutral-fg` on `--success-surface` … `--neutral-surface`. They resolve to the text tones above in each mode, so badge and banner text passes WCAG AA in both. **The base tone fails AA as small text on its tint** (success 3.6:1, warning 3.1:1); use it for fills that stay the same in both modes (the danger button). **For dots, bars, icons and borders, use the mode-aware `--success-mark` … `--neutral-mark`**: the base tone in light mode, the lifted tone in dark mode, where the base tones fall under 3:1 on Navy 700 (info 2.8:1, danger 2.9:1). The `-bg` primitives are light-only and glare on dark surfaces; the `-surface` aliases switch to translucent tints in dark mode.

| Status | Surface token | Text token |
|---|---|---|
| Success | `--success-surface` | `--success-fg` |
| Warning | `--warning-surface` | `--warning-fg` |
| Danger | `--danger-surface` | `--danger-fg` |
| Info | `--info-surface` | `--info-fg` |
| Neutral | `--neutral-surface` | `--neutral-fg` |

**Rules**
- Never use brand navy or red as a status color, with one exception: the Brand status (§7), which marks a unit On Scene. Brand red is not "danger"; danger is `--danger` (and `--danger-fg` / `--danger-mark`).
- Use no more than one semantic color per component.
- Semantic colors cover less than 5% of any screen or page.

### 4.4 Proportions
| Color | Share | Where |
|---|---|---|
| White / Gray 50 | 60–70% | Backgrounds, content areas |
| Navy 700 | 15–20% | Navigation, headers, headings |
| Grays | 10–15% | Body text, borders |
| Red 700 | 5–10% | CTAs, active states, accent rules |
| Semantic | < 5% | Status only |

Never use Red 700 for large background fills.

### 4.5 Print color (starting values)
| Color | Hex | CMYK (naive conversion; **proof before press**) | Pantone candidate |
|---|---|---|---|
| Navy 700 | `#1B2A4A` | 64 / 43 / 0 / 71 | PMS 2767 C (closest; verify against a swatch book) |
| Navy 900 | `#0F1A30` | 69 / 46 / 0 / 81 | — |
| Red 700 | `#C8102E` | 0 / 92 / 77 / 22 | **PMS 186 C** |
| Gray 600 | `#646C79` | 17 / 11 / 0 / 53 | Cool Gray 9 C (approximate) |
| Success | `#059669` | 97 / 0 / 30 / 41 | — |
| Warning | `#D97706` | 0 / 45 / 97 / 15 | — |
| Danger | `#DC2626` | 0 / 83 / 83 / 14 | — |

The CMYK values are mechanical conversions, not press-matched builds. For anything printed in volume (patches, apparatus decals, banners), have the printer match **PMS 186 C** for red and approve a navy drawdown.

---

## 5. Typography

### 5.1 Typefaces
| Role | Token | Typeface | Weights shipped | Use |
|---|---|---|---|---|
| **Primary** | `--font-sans` | **Barlow** | 400, 500, 600, 700, 800 (800 display only); 400 italic for map labels only | Headings, body, buttons, inputs, wordmark |
| **Condensed** | `--font-condensed` | **Barlow Condensed** | 400, 500, 600, 700 | Uppercase labels, table headers, tags, badges, metadata, typeset wordmark |
| **Mono** | `--font-mono` | **JetBrains Mono** | 400, 500 | Numeric table data, timestamps, IDs, unit numbers, code |

All three are free under the SIL Open Font License. **Apps self-host them**, never from Google Fonts or another CDN, so they make no third-party requests and work offline. The package ships them in `fonts/` (Latin and Latin Extended, woff2). `scene-ready-brand-assets` copies them to `/fonts/` in the app's static root, and every app links the same stylesheet:

```html
<link rel="stylesheet" href="/fonts/fonts.css">
```

A bundled app may import `@scene-ready/design-system/fonts.css` instead. Use only the shipped weights; a weight that isn't shipped is faked by the browser. Barlow Italic 400 ships for the basemap's water and park labels (geo builds its map glyphs from it); `fonts.css` doesn't declare it, because the UI never uses italics (§2). For print or desktop work, install the fonts locally.

### 5.2 Fallback stacks by environment
| Environment | Sans | Condensed | Mono |
|---|---|---|---|
| Web / apps | `'Barlow', system-ui, -apple-system, sans-serif` | `'Barlow Condensed', system-ui, sans-serif` | `'JetBrains Mono', Consolas, Monaco, monospace` |
| Email | `'Barlow', Arial, Helvetica, sans-serif` (Outlook: Arial) | `'Barlow Condensed', 'Arial Narrow', Arial, sans-serif` | `Consolas, 'Courier New', monospace` |
| Office docs / slides without Barlow installed | Arial | Arial Narrow | Consolas |

### 5.3 Screen type scale
Each size's line height is its `--leading-*` token (`--leading-base` for `--text-base`); Tailwind's `text-*` utilities set both.

| Token | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `--text-xs` | 12px / 0.75rem | 1.5 | 400 | Captions, timestamps, badges |
| `--text-sm` | 14px / 0.875rem | 1.5 | 400–500 | Labels, helper text, table cells |
| `--text-base` | 16px / 1rem | 1.6 | 400 | Body, inputs |
| `--text-lg` | 18px / 1.125rem | 1.5 | 500–600 | Lead paragraphs, card titles |
| `--text-xl` | 20px / 1.25rem | 1.4 | 600 | Card headings, section labels, modal titles |
| `--text-2xl` | 24px / 1.5rem | 1.3 | 600–700 | Page section headings (H3) |
| `--text-3xl` | 30px / 1.875rem | 1.25 | 700 | Page headings (H2) |
| `--text-4xl` | 36px / 2.25rem | 1.2 | 700 | Primary page headings (H1) |
| `--text-5xl` | 48px / 3rem | 1.1 | 700 | Hero / display |

For the print scale, see §12.

### 5.4 Text colors
These are **semantic aliases**: dark mode flips them automatically (§9.4). Always reference these tokens for text color rather than a gray primitive.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--text-primary` | `#111827` | `#F3F4F6` | Headings, primary body text |
| `--text-secondary` | `#646C79` | `#9CA3AF` | Supporting text, descriptions, metadata, **timestamps** |
| `--text-secondary-elevated` | `#646C79` | `#D1D5DB` | Secondary text on **elevated surfaces** (`--bg-elevated`): menus, popovers, dropdowns, modals, toasts |
| `--text-secondary-on-status` | `#4B5563` | `#D1D5DB` | Secondary text on a **status surface** (`--*-surface`, `--brand-surface`): tinted rows, banners, panels |
| `--text-tertiary` | `#7D8696` | `#9CA3AF` | **Placeholders and decorative text only** (3:1 on the page, cards, elevated surfaces and inputs; not 4.5:1). Empty-value markers (`—` in an empty cell or field) carry meaning: use `--text-secondary` |
| `--text-inverse` | `#FFFFFF` | `#FFFFFF` | Text on dark surfaces (sidebar, buttons) |
| `--text-brand` | `#1B2A4A` | `#FFFFFF` | Branded headings, navigation items |
| `--text-accent` | `#C8102E` | `#F28C9A` | Links, highlighted terms |
| `--text-brand-hover` | `#4A6491` | `#C5D0E0` | Hover on a `--text-brand` link |
| `--text-accent-hover` | `#9A0C24` | `#FCE4E8` | Hover on a `--text-accent` link |
| `--text-disabled` | `#9CA3AF` | `#646C79` | Disabled controls only |

On **elevated surfaces** (menus, popovers, dropdowns, modals and toasts on `--bg-elevated`), use `--text-secondary-elevated` for secondary text, not `--text-secondary`: in dark mode `--text-secondary` is Gray 400 on Navy 500, 4.1:1, which fails AA. The elevated alias is Gray 300 there (7.1:1) and the same Gray 600 as `--text-secondary` in light, where `--bg-elevated` is white.

On a **status surface** (a tinted row, banner or panel on `--success-surface` … `--neutral-surface` or `--brand-surface`), use `--text-secondary-on-status` for secondary text: one token for every tone, and it passes wherever the tint sits (page, card, elevated surface, hovered row). `--text-secondary` fails there: in dark, Gray 400 on a warning tint over a card is 4.2:1 and 3.2:1 over an elevated surface; in light, Gray 600 on the Brand surface over the page is 4.4:1. The on-status alias is Gray 650 in light (at least 5.9:1) and Gray 300 in dark (at least 5.4:1). Don't swap secondary text for the tone's `--*-fg`: that loses the primary/secondary hierarchy. On the neutral surface it matches `--neutral-fg` in both modes; the status label's condensed caps set the two apart.

### 5.5 Rules
- Take weights from the type scale (§5.3) and the component specs; never add a weight for emphasis. Running text stays at 400, with 600 for bold.
- Headings are Navy 700 (or white on dark), never gray and never red.
- Red text is for links and highlighted terms only. Never set body paragraphs in red.
- A text link shows hover by moving to its hover token: `--text-brand` → `--text-brand-hover`, `--text-accent` → `--text-accent-hover`. A link that isn't underlined at rest may add an underline on hover too. An underline alone is never the hover state of a link that's already underlined. On mode-aware surfaces, never hover to a primitive (Navy 900, Red 900): it doesn't lift in dark mode. Surfaces fixed in one mode, such as the marketing footer on Navy 900, may name primitives.
- The minimum size for essential text is **14px** (`--text-sm`) on screen and **9pt** in print. Anything smaller is a caption, badge or timestamp.
- All-caps text always gets letter-spacing: **`--tracking-caps` (0.05em)** for badges, table headers and small labels, **`--tracking-eyebrow` (0.1em)** for eyebrow labels. Nothing outside 0.05–0.1em. Set it in Barlow Condensed at 14px and below.
- Set numbers compared in columns in JetBrains Mono (or Barlow with `font-variant-numeric: tabular-nums`).

---

## 6. Iconography & Imagery

### Icons
| | |
|---|---|
| Library | **Lucide** (`lucide-react` in React apps; SVG export elsewhere) |
| Style | Outline only, stroke 1.5–2, round caps and joins. **Never filled** |
| Sizes | 16px in buttons · 20px default (nav, tables) · 24px in cards and headers · 32–48px in empty states |
| Color | Inherit from text color. Interactive hover goes to `--text-accent` or `--text-brand`, which lift in dark mode. An icon already in one of those colours, or inside a text link, goes to its `-hover` token instead (§5.5) |
| Touch target | ≥ 44×44px hit area on touch screens (`pointer: coarse`); at least 24×24px elsewhere. Smaller controls (32px and 40px buttons, 40px inputs) extend their hit area with padding or a pseudo-element, not their visible size |

**Custom domain icons** (SCBA mask, Maltese cross, SAR grid, rope hardware): draw on a 24px grid with a 1.5px stroke, round caps and joins, no fill, so they sit naturally beside Lucide icons.

The Maltese cross and Star of Life are widely used community symbols, but specific renditions and uses can be protected. Keep them generic, and don't imply endorsement by any agency or association.

### Photography (marketing, print, social)
- **Real, competent, candid**: crews training, equipment in good order, command posts, briefings. Shoot for authenticity, not stock-photo heroics.
- **Never** show identifiable patients, active-incident casualties, or scenes that exploit tragedy.
- Get releases for identifiable personnel. Blur or crop apparatus unit numbers and agency names unless you have permission.
- Grade photos cool and slightly desaturated so navy and red elements stand out against them.
- To put text or the logo over a photo, use a Navy 900 overlay at **60–80%** opacity.

### Illustration and diagrams
- Build flat, geometric line illustrations from the brand palette: navy lines, a single red accent, gray fills.
- Chart series take `--chart-1` → `--chart-2` → `--chart-3` (Navy 700, Navy 300, Gray 550; in dark mode Navy 100, Navy 200, Gray 550), and `--chart-highlight` (Red 700; Red 500 in dark) marks the one series or value the chart is about. All four are 3:1 on the page and card in both modes. Label series directly rather than with a legend. Use semantic colors only when the chart shows status.
- Infographics have their own spec, stylesheet and renderer: §15.

---

## 7. Status Language

These operational states are shared across every product and every medium. A printed roster, an email digest and the app UI use **the same words and the same colors**.

**Badge anatomy**: a pill with a 6px dot and an UPPERCASE label.

```
┌─●──LABEL──┐   (dot + uppercase text inside pill)
└───────────┘
```

`font-size: var(--text-xs); font-weight: 600; font-family: var(--font-condensed); text-transform: uppercase; letter-spacing: var(--tracking-caps); padding: 3px 10px; border-radius: var(--radius-full);` The label uses the status text token (`--*-fg`), the background the surface token (`--*-surface`), and the dot the mark token (`--*-mark`).

| Status | Background | Label | Dot |
|---|---|---|---|
| Success | `--success-surface` | `--success-fg` | `--success-mark` |
| Warning | `--warning-surface` | `--warning-fg` | `--warning-mark` |
| Danger | `--danger-surface` | `--danger-fg` | `--danger-mark` |
| Info | `--info-surface` | `--info-fg` | `--info-mark` |
| Neutral | `--neutral-surface` | `--neutral-fg` | `--neutral-mark` |
| Brand | `--brand-surface` (Navy 700 at 8%; white at 8% in dark) | `--text-brand` | `--brand-mark` (Red 700; Red 300 in dark) |

A row, banner or panel tinted with a status surface keeps its own hierarchy: primary text stays `--text-primary`, the status word uses `--*-fg`, and secondary text (times, units, notes) uses `--text-secondary-on-status` (§5.4).

**`--brand-mark` is a status; `--navy-mark` isn't.** `--brand-mark` is the red ON SCENE dot and means the Brand status, so use it only beside an ON SCENE (or AT PATIENT) label. For brand marks that carry no status (progress bars, timeline dots and rails, step indicators), use `--navy-mark`: Navy 700 in light, Navy 200 in dark, at least 3:1 on the page, cards, elevated surfaces and hovered rows. Never draw a mark with `--text-brand` (`bg-brand`): it's a text colour, and white in dark.

| Domain | State | Label | Status |
|---|---|---|---|
| Personnel | On Duty / Available | ON DUTY | success |
| | Responding / En Route | RESPONDING | warning |
| | On Scene | ON SCENE | brand |
| | Off Duty | OFF DUTY | neutral |
| | In Training | IN TRAINING | info |
| | Out of Service | OUT OF SERVICE | danger |
| Equipment / Apparatus | In Service | IN SERVICE | success |
| | Maintenance Due | MAINT DUE | warning |
| | Out of Service | OOS | danger |
| Apparatus on an incident | Dispatched | DISPATCHED | info |
| | En Route | EN ROUTE | warning |
| | Staging | STAGING | info |
| | On Scene | ON SCENE | brand |
| | At Patient | AT PATIENT | brand |
| | Transporting | TRANSPORTING | warning |
| | At Hospital | AT HOSPITAL | info |
| | Cleared | CLEARED | neutral |
| | Canceled | CANCELED | neutral |
| Incidents | Active / Closed / Archived | ACTIVE / CLOSED / ARCHIVED | warning / success / neutral |
| Preplans | Current / Review Needed / Expired | CURRENT / REVIEW / EXPIRED | success / warning / danger |
| Certifications | Current / Expiring Soon / Expired | CURRENT / EXPIRING / EXPIRED | success / warning / danger |

An apparatus on an incident takes its tone from what it's doing: **warning** while moving, **brand** while working on scene, **info** while committed but stationary off the scene, **neutral** once done. A new state goes wherever that rule puts it; don't add a hue. Several states share info, so the label tells them apart.

**In print or grayscale**, the label carries the meaning on its own. Optionally add a shape: ● success, ▲ warning, ■ danger, ◆ info, ○ neutral, ▼ brand.

---

## 8. Accessibility

Target **WCAG 2.2 Level AA** for all digital output. Apply the same contrast minimums to print.

- **Contrast**: text ≥ **4.5:1**. Large text (≥ 24px, or ≥ 18.66px bold) ≥ **3:1**. UI component boundaries (input borders, a button's border or fill) and focus indicators ≥ **3:1** against the surface they sit on.
- **Placeholders and empty values**: placeholders and decorative text use `--text-tertiary`, held to **3:1** on the page, cards, elevated surfaces and the input fill in both modes: a placeholder is a hint, never the field's only label. An empty-value marker (`—` for "no value") carries meaning, so it is text: `--text-secondary`, 4.5:1. Decorative separators (breadcrumb chevrons) stay `--text-tertiary`.
- **Color**: never the only signal (§1, principle 3). Errors always pair an icon with a text message.
- **Focus**: visible on every interactive element (§9.5), and never hidden behind sticky headers or overlays.
- **Keyboard**: every function is operable, and tab order is logical.
- **Targets**: at least 44×44px hit area on touch screens, and 24×24px elsewhere (WCAG 2.2 asks for 24×24). The visible control can be smaller: see §6.
- **Dragging**: anything done by dragging (canvas editors, reordering) also has a single-pointer alternative.
- **Authentication**: no cognitive tests to sign in; allow paste and password managers.
- **Text alternatives**: meaningful images get alt text. Icon-only buttons get `aria-label`. Decorative marks get `aria-hidden`. Form inputs have associated labels.
- **Motion**: respect `prefers-reduced-motion` (§9.6).

### Verified contrast pairings
Computed with the WCAG 2.x relative-luminance formula. `npm run check` recomputes every row and every token pairing in both modes, and fails if either drifts.

| Foreground | Background | Ratio | Result | Use |
|---|---|---|---|---|
| Gray 900 `#111827` | White `#FFFFFF` | 17.7:1 | ✅ AAA | Primary text |
| Navy 700 `#1B2A4A` | White `#FFFFFF` | 14.2:1 | ✅ AAA | Headings, brand text |
| Navy 700 `#1B2A4A` | Gray 50 `#F9FAFB` | 13.6:1 | ✅ AAA | Headings on the page |
| White `#FFFFFF` | Navy 700 `#1B2A4A` | 14.2:1 | ✅ AAA | Text on sidebar, header bands |
| Gray 100 `#F3F4F6` | Navy 700 `#1B2A4A` | 12.9:1 | ✅ AAA | Dark-mode primary text on cards |
| White `#FFFFFF` | Red 700 `#C8102E` | 5.9:1 | ✅ AA | Primary button (both modes) |
| White `#FFFFFF` | Red 900 `#9A0C24` | 8.6:1 | ✅ AAA | Primary button, hover |
| Red 700 `#C8102E` | White `#FFFFFF` | 5.9:1 | ✅ AA | Links, accent text (light) |
| Red 300 `#F28C9A` | Navy 700 `#1B2A4A` | 6.1:1 | ✅ AA | Links, accent text (dark), on cards |
| Red 300 `#F28C9A` | Navy 900 `#0F1A30` | 7.4:1 | ✅ AAA | Links, accent text (dark), on the page |
| Navy 300 `#4A6491` | White `#FFFFFF` | 6.0:1 | ✅ AA | Brand link hover (light) |
| Red 900 `#9A0C24` | White `#FFFFFF` | 8.6:1 | ✅ AAA | Accent link hover (light) |
| Navy 100 `#C5D0E0` | Navy 700 `#1B2A4A` | 9.1:1 | ✅ AAA | Brand link hover (dark), on cards |
| Navy 100 `#C5D0E0` | Navy 900 `#0F1A30` | 11.1:1 | ✅ AAA | Brand link hover (dark), on the page |
| Red 100 `#FCE4E8` | Navy 700 `#1B2A4A` | 11.8:1 | ✅ AAA | Accent link hover (dark), on cards |
| Red 100 `#FCE4E8` | Navy 900 `#0F1A30` | 14.4:1 | ✅ AAA | Accent link hover (dark), on the page |
| Gray 600 `#646C79` | White `#FFFFFF` | 5.3:1 | ✅ AA | Secondary text, timestamps (light), on cards and elevated surfaces |
| Gray 600 `#646C79` | Gray 100 `#F3F4F6` | 4.8:1 | ✅ AA | Secondary text (light), on a hovered row or menu item |
| Gray 400 `#9CA3AF` | Navy 700 `#1B2A4A` | 5.6:1 | ✅ AA | Secondary and tertiary text (dark), on cards |
| Gray 400 `#9CA3AF` | Navy 900 `#0F1A30` | 6.8:1 | ✅ AA | Secondary and tertiary text (dark), on the page |
| Gray 300 `#D1D5DB` | Navy 500 `#2A3F6A` | 7.1:1 | ✅ AAA | Secondary text on elevated surfaces (dark), `--text-secondary-elevated` |
| Success dark `#047857` | Success bg `#ECFDF5` | 5.2:1 | ✅ AA | Status text (light) |
| Warning dark `#B45309` | Warning bg `#FFFBEB` | 4.8:1 | ✅ AA | Status text (light) |
| Danger dark `#B91C1C` | Danger bg `#FEF2F2` | 5.9:1 | ✅ AA | Status text (light) |
| Info dark `#1D4ED8` | Info bg `#EFF6FF` | 6.2:1 | ✅ AA | Status text (light) |
| Gray 650 `#4B5563` | Gray 100 `#F3F4F6` | 6.9:1 | ✅ AA | Neutral status text (light) |
| Gray 650 `#4B5563` | Danger bg `#FEF2F2` | 6.9:1 | ✅ AA | Secondary text on status surfaces (light), `--text-secondary-on-status` |
| White `#FFFFFF` | Danger `#DC2626` | 4.8:1 | ✅ AA | Danger button |
| Gray 550 `#7D8696` | Gray 50 `#F9FAFB` | 3.5:1 | ✅ UI (3:1) | Input border, placeholders and decorative text (light), on the page |
| Gray 550 `#7D8696` | White `#FFFFFF` | 3.7:1 | ✅ UI (3:1) | Input border, placeholders and decorative text (light), on cards, elevated surfaces and inputs |
| Gray 500 `#8B95A5` | Navy 500 `#2A3F6A` | 3.4:1 | ✅ UI (3:1) | Input and secondary button border (dark), on elevated surfaces |
| Gray 500 `#8B95A5` | Navy 700 `#1B2A4A` | 4.7:1 | ✅ UI (3:1) | Input and secondary button border (dark), on cards |
| Gray 500 `#8B95A5` | Navy 900 `#0F1A30` | 5.7:1 | ✅ UI (3:1) | Input border (dark), on the page |
| Navy 500 `#2A3F6A` | White `#FFFFFF` | 10.4:1 | ✅ UI (3:1) | Focus ring (light) |
| Red 300 `#F28C9A` | Navy 500 `#2A3F6A` | 4.5:1 | ✅ UI (3:1) | Focus ring (dark), on elevated surfaces |
| Navy 700 `#1B2A4A` | Gray 50 `#F9FAFB` | 13.6:1 | ✅ UI (3:1) | Navy mark (light), on the page |
| Navy 200 `#879AB8` | Navy 900 `#0F1A30` | 6.1:1 | ✅ UI (3:1) | Navy mark (dark), on the page |
| Navy 200 `#879AB8` | Navy 700 `#1B2A4A` | 5.0:1 | ✅ UI (3:1) | Navy mark (dark), on cards |
| Navy 200 `#879AB8` | Navy 500 `#2A3F6A` | 3.6:1 | ✅ UI (3:1) | Navy mark (dark), on elevated surfaces |
| Gray 400 `#9CA3AF` | White `#FFFFFF` | 2.5:1 | ❌ Not for text | Gray 400 as light text, even placeholders: don't; use `--text-tertiary` |
| Gray 400 `#9CA3AF` | Navy 500 `#2A3F6A` | 4.1:1 | ❌ Not for text | `--text-secondary` on elevated (dark): don't; use `--text-secondary-elevated`. `--text-tertiary` (decorative, 3:1) may sit there |
| Navy 500 `#2A3F6A` | Navy 500 `#2A3F6A` | 1.0:1 | ❌ Not a boundary | Secondary button fill on elevated (dark): it needs its `--border-secondary` |
| Navy 700 `#1B2A4A` | Navy 700 `#1B2A4A` | 1.0:1 | ❌ Not a mark | Navy 700 as a mark on cards (dark): use `--navy-mark`, which lifts |
| Red 700 `#C8102E` | Navy 700 `#1B2A4A` | 2.4:1 | ❌ Not for text | Red text on navy: never |
| Success `#059669` | Success bg `#ECFDF5` | 3.6:1 | ❌ Not for text | Base tone as text: icons and dots only |
| Warning `#D97706` | Warning bg `#FFFBEB` | 3.1:1 | ❌ Not for text | Base tone as text: icons and dots only |

Dark-mode status text on its surface (all ≥ 4.5:1), text on a dark hovered row (`--bg-hover`, white at 6%: Gray 400 on a hovered card row is 4.7:1), secondary text on status surfaces (`--text-secondary-on-status`; Gray 300 on dark tints is at least 5.4:1, where Gray 400 fell to 3.2:1) and the navy mark on a hovered row (Navy 200 is 3.1:1 on a hovered elevated row) are translucent, so they're checked by `npm run check` rather than listed here.

---

# Part 2 — Media

## 9. Web Applications

### 9.1 Shell
```
┌──────────┬──────────────────────────────────────────┐
│          │ Top bar — 64px, white, 1px Gray 200 bottom│
│ Sidebar  ├──────────────────────────────────────────┤
│ Navy 700 │                                          │
│ 256px /  │ Main — Gray 50 bg, 24px padding          │
│ 64px     │ White cards, 1px Gray 200, 8px radius    │
└──────────┴──────────────────────────────────────────┘
```

| Region | Spec |
|---|---|
| Sidebar (collapsed) | `--sidebar-collapsed` (64px) wide, `--bg-sidebar`, icon-only nav |
| Sidebar (expanded) | `--sidebar-width` (256px) wide, `--bg-sidebar`, icon + label nav |
| Top bar | Remaining width, `--topbar-height` (64px) tall, `--bg-card`, bottom 1px `--border`; when sticky or translucent, positioned at `--z-header` (§9.3) |
| Main content | `--bg-page`, `--space-6` padding |
| Content cards | Fluid width, `--bg-card`, 1px `--border`, `--radius-lg` |

- **Standard shell**: the layout above (Scheduler, Scenario Prep, Auth).
- **Dense tool shell**: full-screen canvas and editor apps (RigPrep Sim) use a 48px **navy** top bar with left and right panels (280px / 320px) around the canvas. This is an approved variant.

**Navigation sidebar**
| Property | Value |
|---|---|
| Nav item | 44px tall, padding 0 `--space-4` (centered when collapsed), `--text-sm` Barlow 500, white at 70% |
| Nav icon | 20px, white at 70% |
| Hover | White at 10% background |
| Active | White text at 100%, 3px `--accent` (Red 700) left border, white at 10% background |
| Section divider | 1px white at 10% |
| Logo area | `--topbar-height` tall, vertically centered |

### 9.2 Components

Apps on Tailwind use the component classes in `tailwind.css`, named under each heading below, instead of building these specs from utilities (README, Components; [ADR 0002](./docs/adr/0002-component-classes-in-tailwind-css.md)). Each class carries its focus, disabled, touch-target and reduced-motion states. Apps not on Tailwind follow the tables.

#### Buttons
Classes: `btn-primary`, `btn-secondary`, `btn-outline`, `btn-ghost`, `btn-danger`, sized with `btn-sm`, `btn-md` (the default), `btn-lg`. On touch screens each button's hit area grows to 44×44px around it, at its visible size (§6).

| Variant | Background | Text | Border | Hover | Use |
|---|---|---|---|---|---|
| Primary | `--accent` (Red 700, both modes) | `--text-inverse` | None | `--accent-hover` (Red 900) | Main CTAs: Save, Submit, Confirm. One per view region |
| Secondary | `--bg-secondary` (Navy 700; dark Navy 500) | `--text-inverse` | 1px `--border-secondary` (none in light; Gray 500 in dark, where the fill matches `--bg-elevated`) | `--bg-secondary-hover` | Secondary actions: View, Details |
| Outline | Transparent | `--text-brand` | 1px `--text-brand` | `--bg-secondary` bg, `--text-inverse` | Tertiary: Cancel, Back, Filter |
| Ghost | Transparent | `--text-brand` | None | `--bg-hover` | Inline actions, icon buttons |
| Danger | `--danger` | `--text-inverse` | None | `--danger-hover` | Destructive: Delete, Remove |
| Disabled | `--bg-disabled` | `--text-disabled` | None | No change (`cursor: default`) | Any inactive button |

| Size | Height | Horizontal padding | Font | Radius |
|---|---|---|---|---|
| sm | 32px | `--space-3` | `--text-sm` / 600 | `--radius-md` |
| md | 40px | `--space-4` | `--text-sm` / 600 | `--radius-md` |
| lg | 48px | `--space-6` | `--text-base` / 600 | `--radius-lg` |

All buttons use `--font-sans` at weight 600. Icon + text buttons have a `--space-2` gap; icons in buttons are 16px.

#### Form inputs
Classes: `field-label`, `field-input` (md; add `field-sm` for sm or `field-lg` for lg), `field-file`, `field-error`. The error state is `aria-invalid="true"` on the input. The label, tied to the input, extends its touch target (§6).

A file input (`<input type="file">`) takes `field-file`, which draws its picker button as an md outline button, with `--text-secondary` file name beside it (`--text-secondary-elevated` in a `modal-panel`); the focus ring and the disabled state are the input's. The button classes don't work on `file:` (`::file-selector-button`): a pseudo-element can't carry their hover and disabled rules.

| Property | Value |
|---|---|
| Height | 32px (sm) / 40px (md) / 48px (lg) |
| Background | `--bg-input` |
| Border | 1px solid `--border-input` (Gray 550 light; Gray 500 dark: 3:1 on the page, cards, elevated surfaces and the input fill) |
| Radius | `--radius-md` |
| Padding | 0 `--space-3` (sm: 0 `--space-2`) |
| Font | `--text-base` Barlow 400, `--text-primary` (sm: `--text-sm`, back to `--text-base` on touch screens) |
| Placeholder | `--text-tertiary` (3:1 on the input fill; a hint, never the only label) |
| Focus | 2px solid `--focus-ring` + `0 0 0 4px var(--focus-ring-shadow)` (§9.5) |
| Error | 2px solid `--danger-mark` + `0 0 0 3px var(--danger-ring-shadow)`; message below in `--text-sm` `--danger-fg`, `--space-1` top margin, with an icon |
| Disabled | `--bg-input-disabled`, `--text-disabled` |
| Label | `--text-sm` Barlow 500, `--text-secondary` (`--text-secondary-elevated` on elevated surfaces such as modals, §5.4), `--space-1` above the input; always visible, never placeholder-only |

**Small inputs** (`field-sm`) are for dense desktop tables and inline editors, never for forms. iOS zooms into an input whose text is under 16px when it takes the focus, so on touch screens (`pointer: coarse`) a small input keeps `--text-base`. At 32px it stays above the 24px target minimum (§8).

#### Segmented controls
Classes: `segmented` (the group), `segmented-grid` (a layout modifier for the group) and `segmented-item` (each button). Use one for a choice among a few options shown at once: day-of-week pickers, view switchers, filter toggles. An item is selected by its own state, never by a class the app toggles: `aria-pressed="true"` on a toggle button, `aria-checked="true"` on a `role="radio"` item in a `role="radiogroup"`, or `data-state="on"` (Radix and similar libraries).

| Property | Value |
|---|---|
| Group | `--bg-input`, 1px `--border-input` boundary (an inset shadow, so it adds no height), `--radius-md`, `--space-1` padding and gap: 40px tall, like an md input |
| Item | 32px, `--space-3` horizontal padding, `--radius-sm`; `--text-sm` Barlow 500, `--text-primary`, transparent |
| Hover | `--bg-hover` (unselected); selected `--bg-secondary-hover` |
| Selected | `--bg-secondary`, 1px `--border-secondary`, `--text-inverse`, Barlow **600**: the fill and the weight both change, so selection doesn't rely on colour (WCAG 1.4.1). The fill (light) or border (dark) is at least 3:1 against `--bg-input` |
| Focus | §9.5 ring on the item |
| Disabled | `--text-disabled` on no fill; a selected disabled item keeps a `--bg-disabled` fill |
| Touch | each item's hit area grows to 44×44px (§6) |

For many options (incident types, unit lists), add `segmented-grid` and the app's columns: `class="segmented segmented-grid grid-cols-2 sm:grid-cols-3"`. It sets only `display: grid`, so no `!` is needed: the group keeps its surface, boundary, radius, padding and `--space-1` gap (between rows too), and each item fills its cell with every state above. Keep labels short enough for the narrowest column; items don't wrap.

#### Switches
Class: `switch`, on a `<button role="switch" aria-checked="false">` or an `<input type="checkbox" role="switch">`. On is `aria-checked="true"` or `:checked`. Use a switch for a setting that takes effect at once (notification preferences, a form builder's Required); in a form that is saved with a button, use a checkbox. Give it a visible label beside it, tied to it (`<label for>` or `aria-labelledby`), never inside it.

| Property | Off | On |
|---|---|---|
| Track | 40×24px, `--radius-full`, `--bg-input`, 1px `--neutral-mark` boundary | `--bg-secondary`, 1px `--border-secondary` |
| Thumb | 16px circle, `--neutral-mark`, at the start | `--text-inverse`, at the end (it slides `--space-4`) |
| Hover | `--bg-hover` track | `--bg-secondary-hover` track |
| Focus | §9.5 ring around the track; the track keeps its boundary under the glow | Same |
| Disabled | `--bg-disabled` track, no boundary, `--text-disabled` thumb | Same, thumb at the end |
| Motion | the thumb slides in `--duration-fast`; at once under reduced motion | |

On and off differ by the thumb's position, not colour alone. The track's boundary and the thumb are each at least 3:1 against what's behind them in both modes. The off boundary is `--neutral-mark`, the same colour as the thumb, not `--border-input`: a switch can sit in a hovered menu or modal row, where the dark input border is 2.9:1. On touch screens the hit area grows to 44×44px (§6).

#### Count pills
Classes: `count` (neutral), `count-info`, `count-warning`, `count-danger`; each stands alone. A count is a number on a tab, a nav item, or an outline or ghost button: unread messages, open alerts, items in a list.

| Property | Value |
|---|---|
| Size | 20px tall, 20px minimum width (one digit stays round), `--space-1` horizontal padding, `--radius-full` |
| Font | `--text-xs` Barlow 600, tabular figures |
| Neutral (`count`) | `--neutral-fg` on `--neutral-surface`: plain counts |
| Info (`count-info`) | `--info-fg` on `--info-surface`: new or unread items |
| Warning (`count-warning`) | `--warning-fg` on `--warning-surface`: items needing attention soon |
| Danger (`count-danger`) | `--text-inverse` on `--danger`, solid (4.8:1 in both modes): alerts needing action now |

Only these tones. White on `--warning` is 3.2:1, so a warning count is always the tint. There is no success count: a count asks for attention, which success doesn't. Don't put a count on a filled button. `npm run check` checks every tone at 4.5:1 in both modes, on the page, cards, elevated surfaces, the sidebar and hovered rows.

Show at most two digits: above 99, show `99+`, and give the full number to screen readers (`<span class="count-danger"><span aria-hidden="true">99+</span><span class="sr-only">120 unread alerts</span></span>`). A count of 0 is hidden, not shown.

#### Cards
Classes: `card`, `card-header`, `card-footer`.

| Property | Value |
|---|---|
| Background | `--bg-card` |
| Border | 1px solid `--border` |
| Radius | `--radius-lg` |
| Padding | `--space-6` body / `--space-4` `--space-6` header and footer |
| Shadow | `--shadow-md`; interactive hover `--shadow-lg` |
| Header | `--text-lg` Barlow 600, `--text-brand`, bottom 1px `--border` |
| Section divider | 1px `--border`, `--space-4` vertical margin |

#### Tables
| Property | Value |
|---|---|
| Header | `--bg-page` background; `--text-xs` Barlow Condensed 600, uppercase, `--text-secondary`, letter-spacing `--tracking-caps` |
| Rows | Bottom 1px `--border`; hover `--bg-hover` |
| Cells | `--space-3` `--space-4` padding; `--text-sm` Barlow 400, `--text-primary`; numbers in JetBrains Mono 500 |
| Empty value | `—` in `--text-secondary`, not `--text-tertiary`, which is for decoration |
| Selected row | `--brand-surface` background + 3px `--text-brand` left border |
| Empty state | Centered, `--text-sm` `--text-secondary`, optional 32px icon above |

#### Modals
Classes: `modal-backdrop`, `modal-panel` (md; `modal-sm`, `modal-md`, `modal-lg`), `modal-header`, `modal-footer`. On a `<dialog>`, `modal-panel` styles its `::backdrop` as the overlay and sets `margin: auto`, which Tailwind's preflight removes from `<dialog>`, so the panel stays centred.

| Property | Value |
|---|---|
| Overlay | `--overlay` (black at 50%; 70% in dark mode) |
| Layer | `modal-backdrop` at `--z-modal` (§9.3); a `<dialog>` needs none |
| Panel | `--bg-elevated`, `--radius-xl`, `--space-6` padding, `--shadow-2xl` |
| Max widths | `--modal-width-sm` 480px / `--modal-width-md` 640px / `--modal-width-lg` 800px |
| Header | `--text-xl` Barlow 600, `--text-brand`, bottom 1px `--border`, `--space-4` `--space-6` padding |
| Footer | Top 1px `--border`, `--space-4` `--space-6` padding, right-aligned buttons |
| Enter | Fade + scale 95% → 100%, `--duration-normal` `--ease-out` |
| Close | Top right, ghost button, 20px X icon |

#### Toasts
| Property | Value |
|---|---|
| Position | Fixed, top right, `--space-4` from the edges |
| Size | 360px max width, `--radius-lg`, `--shadow-lg` |
| Style | `--bg-elevated` with a 4px left border in the status mark (`--*-mark`) |
| Content | 20px status icon + `--text-sm` bold title + `--text-sm` `--text-secondary-elevated` description (toasts are elevated, §5.4); X to dismiss |
| Dismiss | Success and info after 5s; warning and danger persist |
| Enter | Slide in from the right, `--duration-slow` `--ease-out` |

#### Empty states
| Property | Value |
|---|---|
| Layout | Centered in the parent card or content area, `--space-3` between elements |
| Icon | 48px, `--text-tertiary` (decorative) |
| Heading | `--text-lg` Barlow 600, `--text-brand` |
| Description | `--text-sm` Barlow 400, `--text-secondary` |
| Action | Primary or outline button, centered below |

### 9.3 Spacing, radius, elevation
- **Spacing**: 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 (`--space-1` … `--space-24`). Use only these values for margin, padding and gap. The one exception is the badge's `3px 10px` padding (§7), which keeps a 12px label at 24px tall.
- **Radius**: `--radius-none` (tables) · `--radius-sm` 4 (tags) · `--radius-md` 6 (sm and md buttons, inputs) · `--radius-lg` 8 (cards, lg buttons) · `--radius-xl` 12 (modals, hero) · `--radius-full` (avatars, badges and other pills). Don't mix rounded and sharp corners within one card.
- **Shadow**: `--shadow-sm` → `--shadow-2xl`. In dark mode surfaces get lighter as they rise (page Navy 900 → card Navy 700 → elevated Navy 500), and shadows deepen.

#### Layering
One z-index order for every app, lowest first. Use the tokens, never literal numbers.

| Token | Utility | Value | For |
|---|---|---|---|
| `--z-dropdown` | `z-dropdown` | 10 | Menus, pickers and popovers in page content |
| `--z-header` | `z-header` | 20 | The top bar: page dropdowns scroll under it |
| `--z-overlay` | `z-overlay` | 30 | Drawer and mobile-sidebar backdrops (`--overlay`) drawn as a sibling of their panel |
| `--z-modal` | `z-modal` | 40 | Drawers, the mobile sidebar, and `modal-backdrop`, which wraps its panel and so takes the panel's layer |
| `--z-toast` | `z-toast` | 50 | Toasts |

**Give the top bar a z-index itself, not only its menus.** A sticky or fixed top bar, or one with `backdrop-filter` (a blurred bar), `opacity` below 1, `transform` or `filter`, is its own stacking context: its children's z-index only orders them inside it. With no z-index of its own the bar sits at level 0, and any positioned content later on the page (a `relative` card) paints over its open menu. A blurred dark bar shows the bug even where the light bar doesn't. So position the bar at `--z-header` (`sticky top-0 z-header`); a menu inside it then needs no layer token.

A second sticky bar (tabs, a table toolbar) sits below the top bar, at `--z-dropdown` or between the two (`z-[calc(var(--z-header)-5)]`): at the same level, the later bar paints over the top bar's menus. Any other layer of an app's own goes between two steps the same way.

A `<dialog>` opened with `showModal()`, and a `popover`, sit in the browser's top layer, above every z-index, and need none. A toast that has to show over an open `<dialog>` uses `popover="manual"` too.

### 9.4 Dark mode
Dark mode is a first-class requirement, not an option: it's what crews use in apparatus cabs, command posts and at night.

**Wiring**: `tokens.css` follows the OS. With no `data-theme`, the semantic aliases switch with `prefers-color-scheme`; `data-theme="dark"` forces dark on that element and its descendants; `data-theme="light"` on `<html>` forces light. Components that use `--bg-page`, `--text-primary`, `--border`, `--success-fg` … need no per-component dark CSS. Each theme also sets `color-scheme` (`light` or `dark`) on the same selectors, so native controls (date and time pickers, `<select>` menus, checkboxes, radio buttons, scrollbars) switch with it; don't set `color-scheme` in the app. `tailwind.css` declares the `dark:` variant with the same rule, so `dark:` utilities switch together with the tokens; don't declare one in the app. Don't use a `.dark` class or `light-dark()`.

| App | Sets on `<html>` |
|---|---|
| Has a theme setting (Light / Dark / System) | `data-theme` to the resolved `light` or `dark`; nothing when the user picks System |
| Follows the OS, no setting | nothing |
| **Has no dark mode** | **`data-theme="light"`** — without it the app turns dark on dark-mode machines |

Set it before first paint (an inline script in `<head>` or server-rendered) so the page doesn't flash the wrong theme. `data-theme="light"` is honored on `<html>` only; `data-theme="dark"` works on any element. The decision is recorded in [ADR 0001](./docs/adr/0001-follow-the-os-theme.md).

| Element | Token | Light | Dark |
|---|---|---|---|
| Page | `--bg-page` | `#F9FAFB` | `#0F1A30` Navy 900 |
| Card | `--bg-card` | `#FFFFFF` | `#1B2A4A` Navy 700 |
| Elevated surface | `--bg-elevated` | `#FFFFFF` | `#2A3F6A` Navy 500 |
| Sidebar | `--bg-sidebar` | `#1B2A4A` | `#0A1220` Navy 950 |
| Input background | `--bg-input` | `#FFFFFF` | `#1B2A4A` |
| Primary text | `--text-primary` | `#111827` | `#F3F4F6` |
| Secondary text | `--text-secondary` | `#646C79` | `#9CA3AF` |
| Secondary text on elevated surfaces | `--text-secondary-elevated` | `#646C79` | `#D1D5DB` Gray 300 |
| Secondary text on status surfaces | `--text-secondary-on-status` | `#4B5563` Gray 650 | `#D1D5DB` Gray 300 |
| Tertiary text | `--text-tertiary` | `#7D8696` Gray 550 | `#9CA3AF` |
| Link / accent text | `--text-accent` | `#C8102E` Red 700 | `#F28C9A` Red 300 |
| Link hover | `--text-brand-hover` / `--text-accent-hover` | `#4A6491` Navy 300 / `#9A0C24` Red 900 | `#C5D0E0` Navy 100 / `#FCE4E8` Red 100 |
| Borders | `--border` | `#E5E7EB` | `rgba(255,255,255,0.10)` |
| Input border | `--border-input` | `#7D8696` Gray 550 | `#8B95A5` Gray 500 |
| Primary button | `--accent` / `--accent-hover` | `#C8102E` / `#9A0C24` | `#C8102E` / `#9A0C24` |
| Secondary button | `--bg-secondary` / `--bg-secondary-hover` | `#1B2A4A` / `#0F1A30` | `#2A3F6A` / `#4A6491` |
| Secondary button border | `--border-secondary` | `transparent` (none) | `#8B95A5` Gray 500: 3:1 on every dark surface |
| Focus ring | `--focus-ring` | `#2A3F6A` Navy 500 | `#F28C9A` Red 300 |
| Input error glow | `--danger-ring-shadow` | `rgba(220,38,38,0.15)` Danger at 15% | `rgba(248,113,113,0.25)` Danger lifted at 25% |
| Status text | `--success-fg` … `--neutral-fg` | Text tones (§4.3) | Lifted / pale tones (§4.3) |
| Status surfaces | `--success-surface` … | `-bg` tints | Lifted color at 14% opacity |
| Status marks | `--success-mark` … | Base tones | Lifted (`-light`) tones; neutral Gray 400 |
| Brand status | `--brand-surface`, `--brand-mark` | Navy 700 at 8%, Red 700 | White at 8%, Red 300 |
| Navy mark (progress, timelines, steps) | `--navy-mark` | `#1B2A4A` Navy 700 | `#879AB8` Navy 200: 3:1 on every dark surface |
| Neutral surface | `--neutral-surface` | `#F3F4F6` | `rgba(255,255,255,0.08)` |
| Hover overlay | `--bg-hover` | `#F3F4F6` | `rgba(255,255,255,0.06)`: at 8%, Gray 400 text on a hovered card row is 4.4:1 |
| Modal / drawer backdrop | `--overlay` | `rgba(0,0,0,0.5)` black at 50% | `rgba(0,0,0,0.7)` black at 70%: deepens like the shadows |
| Disabled button / input | `--bg-disabled` / `--bg-input-disabled` | `#E5E7EB` / `#F3F4F6` | white at 8% / 5% |
| Disabled text | `--text-disabled` | `#9CA3AF` | `#646C79` |
| Shadows | `--shadow-sm` … `-2xl` | 5–20% black | 30–50% black |

**Rules**
- Never invert brand colors: navy stays navy and red stays red. Only lightness shifts.
- **Red text lifts; red fills don't.** Links and accent text lift to Red 300, and their hover to Red 100; the primary button stays Red 700 so its white label passes. Red 500 is decorative only.
- On elevated surfaces, secondary text is `--text-secondary-elevated`, never `--text-secondary` (4.1:1 on Navy 500).
- On status surfaces, secondary text is `--text-secondary-on-status`, never `--text-secondary` (4.2:1 on a warning tint over a card).
- Draw navy marks with `--navy-mark`, never Navy 700 or `--text-brand`: Navy 700 vanishes on dark cards, and `--text-brand` is white in dark.
- A secondary button's Navy 500 fill disappears on Navy 500 elevated surfaces (modals, menus, toasts), so in dark it carries a Gray 500 border (`--border-secondary`). Build secondary buttons with `btn-secondary`, or give them that border.
- Test every state in both modes, especially focus rings, errors and disabled inputs.

### 9.5 Focus ring
One rule; `--focus-ring` and `--focus-ring-shadow` flip in dark mode.

```css
:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px var(--focus-ring-shadow);
}
```

### 9.6 Motion
| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 100ms | Hover color changes |
| `--duration-normal` | 200ms | Dropdowns, tooltips, modals, sidebar |
| `--duration-slow` | 300ms | Toasts, drawers (**maximum** for any animation) |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Two-way transitions |

- Animate only `transform` and `opacity`.
- **No entrance animations on page load.** Content must be visible immediately.
- Under `prefers-reduced-motion: reduce`, cut durations to about 0 and replace slides with fades.
- Sidebar expand/collapse: `--duration-normal`. Modal enter: fade + scale, `--duration-normal`. Toast enter: slide, `--duration-slow`. Hover: `--duration-fast` on background, color and border color.

### 9.7 Responsive breakpoints
| Min width | Name | Max content | Columns | Gutter | Margin |
|---|---|---|---|---|---|
| 0 | Mobile | 100% | 4 | 16px | 16px |
| 640px | Small tablet | 640px | 8 | 16px | 24px |
| 768px | Tablet | 768px | 8 | 24px | 32px |
| 1024px | Desktop | 1024px | 12 | 24px | 32px |
| 1280px | Large | 1280px | 12 | 24px | auto |
| 1536px | Wide | 1280px (`--content-max-width`) | 12 | 32px | auto |

Below 1024px, the sidebar collapses to an off-canvas drawer. While it is open, `--overlay` covers the page behind it, as behind a modal (§9.2).

---

## 10. Marketing Websites

Marketing pages use the same tokens as the apps with more room to breathe and more expressive type. A marketing page should still feel like the brand of the product it sells.

| Element | Spec |
|---|---|
| Header | White (or Navy 700 over a hero), 64–72px tall, parent lockup left (≥ 160px wide), nav in Barlow 500 `--text-base`, one **`--accent` primary CTA** at right ("Request a Demo") |
| Hero | Navy 900, or a photo with a 60–80% navy overlay. H1 Barlow 700 48px (`--text-5xl`), up to 64px on wide screens, white, `letter-spacing: -0.01em`; subhead `--text-lg`–`--text-xl` (18–20px), Gray 100 or 300; primary red CTA + white outline secondary |
| Section rhythm | `--space-20`–`--space-24` vertical padding on desktop, `--space-12`–`--space-16` on mobile. Alternate white and Gray 50 sections, with one Navy 700 band per page at most (e.g. testimonial or final CTA) |
| Eyebrow labels | Barlow Condensed 600, `--text-sm`, uppercase, `--tracking-eyebrow`, **`--text-accent`** (Red 700 on light backgrounds, Red 300 on dark), above section H2s |
| Content width | `--content-max-width` (1280px) max grid; long-form text 65–75 characters per line (≈ 680px) |
| Feature cards | App card spec; Lucide icon 24–32px in a `--brand-surface` rounded square (`--radius-xl`) |
| Accent rule | A 48px × 3px Red 700 bar under key headings echoes the lockup's rule. Use it sparingly |
| Footer | Navy 900; reversed lockup; links in Gray 400 → white on hover; tagline "Prepared to Perform."; © line in `--text-xs` Gray 400 |
| Forms | App input spec; always show visible labels, never placeholder-only |

Keep the product-UI restraint: no gradients on the brand colors, no glassmorphism, no illustration styles that clash with outline icons.

---

## 11. Email

### 11.1 Layout: the design-system wrappers
Transactional email uses the wrappers in [`emails/`](./emails/README.md): `wrapSimpleMessage` (password reset, verification, notices), `wrapIncidentAlert` (callouts, apparatus OOS, expiring certifications) and `wrapDigest` (daily and weekly summaries). They produce:

```
Gray 50 page background, 600px column
├─ Header — white card section, the brandmark lockup centered (240px image, so the
│     artwork clears the 160px minimum);
│     the reversed lockup swaps in for dark-mode clients
├─ Body — white card
│     Headline: Barlow 600, 24px / 1.3, Navy 700
│     Paragraphs: 16px, primary text, line-height 1.6 (§5.3)
│     Incident alerts: a status strip (status surface, 4px base-tone left bar,
│       Barlow Condensed uppercase label in the status text tone) + facts table
│     CTA button: Red 700, white 16px 600, 12px × 24px padding, 8px radius,
│       48px tall; its URL shows below it as a fallback link
└─ Footer — Gray 50, centered 12px secondary text:
      "Scene Ready · sceneready.tech", why-you-got-this line, support address;
      Policy email gives its own reason and adds "Unsubscribe · Manage
      notifications" links above the support address
```

Light is the default (inline styles). Dark activates in clients that honor `prefers-color-scheme` or Outlook's `[data-ogsc]`: surfaces flip to Navy 900 / 700, links lift to Red 300 and status text to its dark-mode `--*-fg` tones (the lifted and pale colours, §4.3). New email goes through these wrappers; product-specific templates move to them.

### 11.2 Technical rules
- The wrappers handle table layout, inline styles and bulletproof buttons (MJML). Hand-built email follows the same rules.
- **Logos are hosted PNGs in production.** Pass `logoUrl` / `logoDarkUrl` pointing at `scene-ready-brandmark.png` and `-reversed.png` (480×240, 2× the header), served by an app that runs `scene-ready-brand-assets`. The default SVGs on GitHub are for development only: Outlook's Word renderer and several webmail clients don't render SVG. Keep `alt="Scene Ready"`.
- Fonts: Barlow first, falling back to Arial (§5.2). Web fonts load only in Apple Mail and iOS, and that's fine.
- Always send a plain-text part alongside the HTML, and give every CTA a visible fallback URL.
- Minimum text is 14px for body copy. 12px is only for the footer, status labels (badges, the status strip) and metadata lines such as timestamps (§5.3). CTA tap targets are at least 44px tall.
- Test dark-mode rendering in real clients before a release.

### 11.3 Subject lines and copy
- Sentence case, under ~50 characters, say what happened: "Reset your password", "You've been added to Station 3 — B Shift", "Certification expiring in 30 days".
- No emoji, no ALL CAPS, no urgency theatrics.
- From name: **Scene Ready** or **Scene Ready {Product}**.

### 11.4 Email signature (staff)
```
Firstname Lastname
Title | Scene Ready
sceneready.tech
```
Name in Barlow/Arial 600, 14px, Navy 700. Other lines in 14px Gray 600. You may add a 16px red rule and the typeset wordmark. No image-only signatures, quotes, or rows of social icons.

---

## 12. Printed Documents

Covers reports, letterhead, training handouts, exercise documents (HSEEP situation manuals, after-action reports), preplans, rosters and proposals.

### 12.1 Page setup
| | US Letter (default) | A4 |
|---|---|---|
| Margins | 0.75in (19mm) all sides; 1in outer for bound docs | 20mm |
| Grid | 12 columns, 0.25in (6mm) gutter | same |
| Header | Icon (6–8mm) + typeset "SCENE READY" in Barlow Condensed 700 8–9pt Navy, +0.1em, left; document title in 8–9pt Gray 600, right; 0.5pt Gray 300 rule below |
| Footer | "Page 3 of 12" right; classification or "Prepared to Perform." left; 8pt Gray 600 |

### 12.2 Print type scale
| Element | Size / leading | Weight | Color |
|---|---|---|---|
| Cover title | 32–40pt / 1.1 | Barlow 700 | Navy 700 |
| H1 | 20pt / 24pt | Barlow 700 | Navy 700 |
| H2 | 14pt / 18pt | Barlow 700 | Navy 700 |
| H3 / eyebrow | 10pt / 12pt, uppercase, +0.1em | Barlow Condensed 600 | Navy 700 for an H3; Red 700 for an eyebrow above a heading |
| Body | **10–11pt / 14–15pt** | Barlow 400 | Gray 900 |
| Table text | 9pt / 12pt | Barlow 400; numbers in JetBrains Mono | Gray 900 |
| Table header | 9pt uppercase, +0.05em | Barlow Condensed 600 | White on Navy 700, or Gray 700 on Navy 50 |
| Captions, footnotes | 8pt / 10pt | Barlow 400 | Gray 600 |
| Minimum | **8pt** captions / **9pt** essential text | | |

### 12.3 Page elements
- **Cover page**: full-bleed Navy 700 or 900 panel on the upper 40–60% with the reversed lockup (≥ 60mm wide), title in white, and document metadata (date, version, org) in Gray 100. The lower portion stays white. A 3pt Red 700 rule may mark the panel's edge.
- **Letterhead**: parent lockup top left (40–50mm wide), contact block top right in 9pt Gray 600, 0.5pt Red 700 rule under the header, nothing else.
- **Callouts**: Navy 50 background, 3pt Navy 700 left rule. Warnings use the warning tint with a warning-tone left rule **plus** a "CAUTION" or "WARNING" label.
- **Tables**: zebra rows in Gray 100 or Navy 50 at 50%, no vertical rules, 0.5pt Gray 300 horizontal rules.
- **Status in print**: use the §7 labels. Documents are often photocopied in grayscale, so the words carry the meaning on their own.

### 12.4 Production
- Export **PDF/X-4** for professional print and **tagged PDF (PDF/UA)** for digital distribution (headings, reading order, alt text).
- Use vector logos. The brandmark SVGs are already outlined; convert to PDF/EPS as the printer needs. Raster images need ≥ 300 ppi at final size.
- Give full-bleed covers 0.125in (3mm) of bleed.
- Rich black for large navy areas is the printer's call. Don't specify 100K for navy panels.
- For operational documents (preplans, rosters, field guides), stay print-friendly: no large solid-navy areas that eat toner, and the page must still read on an office black-and-white laser.

### 12.5 Word / Google Docs template settings
Where Barlow can't be embedded, use Arial for headings and body and Arial Narrow for labels.
Heading 1: 20pt bold Navy `#1B2A4A`, 18pt space before. Heading 2: 14pt bold Navy. Heading 3: 10pt bold caps, character spacing expanded by 1pt (+0.1em), Navy. Normal: 10.5pt, exactly 15pt line spacing, 6pt after, `#111827`. Table style: header row Navy fill with white bold text, banded rows `#F3F4F6`.

---

## 13. Presentations

| | |
|---|---|
| Aspect | 16:9 |
| Title slide | Navy 900 background; reversed lockup top left or centered; title Barlow 700 40–48pt white; subtitle 20pt Gray 300; 4pt × 80px Red 700 rule |
| Section divider | Navy 700 background; eyebrow in Barlow Condensed, Red 300; section title 36pt white |
| Content slide | White background; title 28–32pt Navy 700 top left; body **≥ 18pt** Gray 900; icon mark 24px bottom right or slide number 12pt Gray 600 |
| Data | Chart palette from §6. Highlight one series in Red 700 and keep the rest navy and gray. A slide that is one number or one chart can be an infographic canvas (`ig--landscape`, §15) |
| Limits | One idea per slide, no more than 6 bullets, no clip art, no transitions beyond a fade |

---

## 14. Social Media & Avatars

| Asset | Spec |
|---|---|
| Profile avatar | `social/avatar-400.png` (or `-1080` where a platform takes larger): the favicon's chevrons on a full Navy 700 square, so a circle crop matches the disc and a square or rounded crop shows no corners |
| App store / PWA icon | `scene-ready-appicon.svg` at 512, 192, 180, 128 |
| Cover / banner | Navy 900 background or dark-overlay photo, reversed lockup, tagline. Keep key content inside the platform's safe area (centered ~60%). Ready-made: `social/banner-x.png` 1500×500, `banner-linkedin-company.png` 1128×191, `banner-linkedin-profile.png` 1584×396, `banner-facebook.png` 1640×624, `banner-youtube.png` 2560×1440 (lockup inside the 1546×423 safe area), `banner-discord.png` 960×540 (large lockup below centre: Discord shows the banner about 240px wide, under the server name) |
| Post graphics | 1080×1080 or 1080×1350. Light or navy background, one headline in Barlow 700, one red accent, icon mark in a bottom corner at ≥ 48px. Build them as infographic canvases (§15), which hold these rules, whether or not the post carries data |
| Link previews (OG) | 1200×630. Navy 900 background, reversed lockup or icon left, page title 56–64px white. `social/og-default.png` is the lockup alone, for pages with no title image of their own |
| Copy | Voice rules from §2. Tag agencies only with permission. No real-incident imagery without consent |

---

## 15. Infographics

An infographic makes one point (a number, a comparison, a process) that a reader gets in the two seconds it holds their eye in a feed, and can check afterwards. It covers social post graphics (§14), carousels, link previews that carry data, and graphics in web pages (§10).

### 15.1 Build from the package

Every infographic is an HTML page styled by [`infographics/infographics.css`](./infographics/infographics.css) and rendered to PNG by `scene-ready-infographic`. The stylesheet is built only from tokens, so a canvas follows the brand, and its dark theme, the way an app does; the renderer checks each canvas against the rules below before it writes a file. Start from [`infographics/template.html`](./infographics/template.html). [`infographics/examples.html`](./infographics/examples.html) shows every pattern in both themes (`npm run render-examples`). Don't draw infographics in a design tool with hand-picked values: they drift from the tokens and skip the checks.

### 15.2 Canvases

One canvas is one `<section class="ig ig--<size>" id="…" data-alt="…">`. A file can hold several: the slides of a carousel, or one graphic at several sizes.

| Class | Pixels | Use |
|---|---|---|
| `ig--square` | 1080×1080 | Feed post: Instagram, Facebook, LinkedIn |
| `ig--portrait` | 1080×1350 | Feed post with more room (4:5), carousel slides |
| `ig--story` | 1080×1920 | Stories and reels covers. The top and bottom 250px stay clear of the app's own UI |
| `ig--landscape` | 1200×675 | X and LinkedIn posts, inline web graphics (16:9) |
| `ig--og` | 1200×630 | Link preview for a page that leads with a number (§14) |
| `ig--article` | 1200 wide, height from content | Long web graphics in a page; render at `--scale 2` |

**Theme.** A canvas is light (Gray 50, with white panels) unless it carries `data-theme="dark"` (Navy 900, with Navy 700 panels). Both use the same classes; the semantic aliases switch. Keep one theme across a carousel.

### 15.3 Type on a canvas

Canvas sizes are canvas pixels, not screen pixels: a 1080px post shows about 400px wide on a phone, so everything is set larger than the screen scale (§5.3). The scale lives in `infographics.css` as `--ig-text-*`; use those, not your own sizes.

| Token | Size | Use |
|---|---|---|
| `--ig-text-display` | 220px (160px on `landscape`, `og`) | The one hero number, Barlow 800 |
| `--ig-text-stat` | 112px (96px) | A number in a stat grid, Barlow 800 |
| `--ig-text-title` | 72px (64px) | The headline, Barlow 700 |
| `--ig-text-lead` | 40px | Dek, step titles, quotes |
| `--ig-text-body` | 32px | Body, list items, bar labels and values |
| `--ig-text-label` | 28px | Condensed caps: eyebrow, panel labels, statuses, the site name |
| `--ig-text-caption` | 24px | Source line. **The floor: no text on a canvas is smaller** |

Numbers set in Barlow use tabular lining figures; times in a timeline use JetBrains Mono. The rules of §5.5 hold: no italics, caps always tracked, headings never gray.

### 15.4 Anatomy

| Part | Holds |
|---|---|
| Header `.ig-header` | Eyebrow (topic, in red caps), the headline (`.ig-title`, ten words or fewer, stating the point rather than the topic: "Most crews still track certs on paper", not "Certification tracking"), and optionally the accent rule (`.ig-rule`) or a one-sentence dek (`.ig-dek`) |
| Body `.ig-body` | One pattern from §15.5. Two at most, when the second supports the first (a timeline and a quote) |
| Footer `.ig-footer` | Source line (`.ig-source`), `sceneready.tech` (`.ig-url`) and the icon mark (`.ig-mark`, which reverses on a dark canvas). Every canvas has one |

### 15.5 Patterns

| Pattern | Markup | Use when | Limits |
|---|---|---|---|
| Hero stat | `.ig-stat.ig-stat--hero` | One number is the story | One per canvas |
| Stat grid | `.ig-stats` of `.ig-stat` | A few numbers that belong together | 2–4 stats; `--ig-cols` sets columns |
| Bar chart | `.ig-bars` of `.ig-bar` | Comparing amounts across categories | 2–6 bars, direct labels, sorted largest first unless the order means something (time, rank) |
| Steps | `.ig-steps` | A process or checklist in order | 3–5 steps |
| Comparison | `.ig-compare` of `.ig-panel` | Before and after, this or that | 2 columns (3 on `landscape`) |
| Icon list | `.ig-list` with `.ig-icon` | Parallel items that each need a word of explanation | 3–4 items; Lucide icons (§6) inlined with `stroke="currentColor"` |
| Timeline | `.ig-timeline` | Events in time | 3–6 events |
| Label–value list | `.ig-pairs` (a `<dl>`) | Facts about one thing: a piece of gear, a standard, a policy | 3–6 rows; a value the source doesn't give is `.ig-empty` "Not published", never a guess |
| Figure | `.ig-figure` with `.ig-marker` and `.ig-key` | Naming the parts of something, on a line drawing or photo | 2–5 numbered markers, each named in the key. Inline SVG drawn with `stroke="currentColor"` follows the theme; a photo needs the rights to use it (§6) |
| Safety callout | `.ig-callout` | The caution that must travel with the graphic ("A working load is not a breaking strength") | One per canvas, two sentences or three short bullets. Brand colours, not the warning status: status colours mean a unit's or record's state (§4.3) |
| Quote | `.ig-quote` with `<cite>` | A crew member's words, with permission | One quote, 25 words or fewer |
| Status | `.ig-status--success` … `--neutral` | Only when the graphic shows a status (§7) | Paired with its text label, as everywhere |

**Charts.** Bars start at zero and are labelled directly: no legend, no gridlines, no axis to read. A bar's `--value` is its length as a percentage of the longest bar the chart could show (value ÷ max × 100). No pie or donut charts, 3D, dual axes or chart junk: use a stat grid or a bar chart instead.

### 15.6 Color

- Chart series use `--chart-1`, `--chart-2`, `--chart-3` in that order (§6), and `--chart-highlight` marks the one series or value the graphic is about. They lift in dark mode like any mark.
- **One highlight per canvas**: a red word in the headline (`.ig-accent`), a red stat, bar, step, timeline event, label–value row or panel rule. Red carries the point; when everything is red, nothing is.
- Status colors only for status (§4.3), and the proportions of §4.4 still hold: navy and gray carry the canvas, red is the accent.

### 15.7 Words, data and alt text

- **Short.** Aim for 60 words or fewer on a square or landscape canvas; the renderer warns above 90. Cut words before shrinking type, and split into a carousel before cramming.
- **Sourced.** Every number names its source in the footer: publisher, title, year ("NFPA, U.S. Fire Department Profile, 2024"). Our own product data says so and gives the base ("Scene Ready platform data, 2026, 140 departments"). Round to what the source supports; don't add precision it lacks. A canvas without data may use the source line for a short note or leave it empty.
- **Honest.** No real-incident imagery, identifiable patients or exploited tragedy (§6), and no agency names, patches or unit numbers without permission. Illustrative numbers are labelled as examples on the canvas.
- **Voice.** §2: the crew's own terms, active voice, no hype.
- **Alt text.** `data-alt` holds what a reader who can't see the image needs: the point and every number on it, in one or two sentences. The renderer writes it to `<id>.alt.txt`; post it with the image, and use it as the `alt` of the `<img>` on the web.

### 15.8 Render

```sh
npx scene-ready-infographic path/to/infographic.html [--out <dir>] [--scale 2] [--only <id>]
```

It needs Playwright with Chromium (`npm i -D playwright && npx playwright install chromium`, or `PLAYWRIGHT_CHROMIUM_PATH` set to a Chromium already installed), serves `@scene-ready/design-system` at `/ds/` and the source's own folder at `/`, and blocks the network, so a render is the same on every machine. Each canvas becomes `<id>.png` and `<id>.alt.txt`. Render social canvases at the default `--scale 1` (platforms want the exact size) and web canvases at `--scale 2`.

A canvas fails, and nothing is written for it, when it has no `id` or `data-alt`, no size class, content that spills out of its section or the canvas's padding, text under 24px, a font weight the package doesn't ship, more than one highlight, data (stats, bars, a label–value list) without a source line, or no footer mark.

---

# Part 3 — Reference

## 16. Design Tokens

### 16.1 CSS custom properties
The canonical definitions live in [`tokens.css`](./tokens.css): primitives (`--navy-700`, `--gray-50`, `--space-4` …) and semantic aliases (`--bg-page`, `--text-primary`, `--border`, `--accent`, `--focus-ring`, `--success-fg` …) that follow the OS color scheme unless `data-theme` sets one (§9.4). Prefer the aliases whenever a value should change between modes; use primitives only when it shouldn't.

Install the package from a pinned tag and import the tokens once at the application root, before any component styles:

```json
{ "dependencies": { "@scene-ready/design-system": "https://codeload.github.com/Scene-Ready/design-system/tar.gz/refs/tags/vX.Y.Z" } }
```

```css
@import "@scene-ready/design-system/tokens.css";
```

### 16.2 Tailwind CSS v4
Apps on Tailwind import the shared theme after the tokens and keep no brand values of their own:

```css
@import "tailwindcss";
@import "@scene-ready/design-system/tokens.css";
@import "@scene-ready/design-system/tailwind.css";
```

The theme maps Tailwind's colors (`navy-*`, `red-*`, `gray-*`, status tones and the semantic aliases as `bg-page`, `text-primary`, `text-secondary-elevated`, `text-secondary-on-status`, `text-success-fg`, `bg-danger-surface`, `text-accent-fg` …), fonts, sizes, radii, shadows, easing and z-index (`z-dropdown` … `z-toast`, §9.3) onto the token variables. The theme also declares the `dark:` variant (§9.4), so apps declare none, and defines the §9.2 component classes (`btn-primary`, `field-input`, `modal-panel` …). The red and gray scales replace Tailwind's. For red text use `text-accent-fg`, not `text-accent` (the fill, Red 700 in both modes). See the [README](./README.md#tailwind) for the full mapping.

### 16.3 Changing a token
Update `tokens.css` (dark values in `[data-theme='dark']` only, then `npm run sync-dark` to regenerate the OS-following copy), any table here that quotes the value, `tailwind.css` (if a token is added, renamed or removed) and `emails/tokens.js` (email clients can't read CSS variables). Then run `npm run check`, which fails if the two dark copies differ, on a theme reference to a missing token, on a token pairing below its contrast minimum in either mode, or on a ratio in §8 that doesn't match its colors. Bump `version` in `package.json`; merging to `main` tags and releases it. Apps bump their pin by hand.

---

## 17. Asset Inventory

All brand files ship in this package under `assets/`. Apps never commit copies: `scene-ready-brand-assets <dir>` copies the fixed-URL files (favicon, brandmarks, icons) and the fonts into the app's static root at build time, and UI code imports marks from `@scene-ready/design-system/assets/…`.

| File | Size / viewBox | Notes |
|---|---|---|
| `scene-ready-brandmark.svg` | 400×200 | Parent lockup, navy; text outlined |
| `scene-ready-brandmark-reversed.svg` | 400×200 | Parent lockup, reversed; text outlined |
| `scene-ready-brandmark.png` | 480×240 | Parent lockup for email, 2× the 240px header (§11.2); exported from the SVG |
| `scene-ready-brandmark-reversed.png` | 480×240 | Reversed lockup for email; exported from the SVG |
| `scene-ready-icon.svg` | 100×100 | Icon mark, navy |
| `scene-ready-icon-reversed.svg` | 100×100 | Icon mark, reversed |
| `scene-ready-appicon.svg` | 512×512 | Navy rounded square, rx 96 |
| `scene-ready-favicon.svg` | 512×512 | Navy disc |
| `favicon.ico` | 16, 32 | Parent favicon |
| `social/` | — | Avatar (400, 1080), platform banners and the default OG image, SVG and PNG (§14). Generated by `npm run export-social`; rerun after changing the favicon or reversed brandmark |
| `fonts/` | — | Barlow, Barlow Condensed, JetBrains Mono (woff2) + `fonts.css` |
| `infographics/infographics.css` | — | Infographic canvases and patterns (§15), built from the tokens |
| `infographics/template.html` | — | Starting point for a new infographic |
| `infographics/examples.html` | — | Every infographic pattern, light and dark, with made-up data |

Product icons (`product-icon.svg`, a product's own `favicon.ico`) live in their product's repo.

**To be produced**: PNG exports of the icon for email (36/72px), monochrome marks (1-color navy, white and black) for embroidery, stamps and fax, and the Technology and Training marks. A link preview with a page title is an `ig--og` canvas (§15).

---

## 18. Do's and Don'ts

### Logo
- ✓ Use only the official assets. Keep clear space of one chevron height. Use the reversed mark on dark backgrounds
- ✓ Use hosted PNGs in email
- ✗ Don't rotate, skew, recolor, glow, shadow or outline the mark
- ✗ Don't place it on red, semantic colors, or busy photos without a ≥ 60% dark overlay
- ✗ Don't use SVG logos in production email

### Color
- ✓ Let navy dominate, with red as the accent. Keep semantic colors for status only
- ✓ Use the `-fg` / `-surface` tokens for status text and backgrounds; `--*-mark` for dots, bars and icons; `--text-secondary-on-status` for secondary text on a tint
- ✓ Use `--navy-mark` for progress bars, timeline dots and step indicators; keep `--brand-mark` for the ON SCENE status
- ✓ Check contrast for every new pairing (`npm run check` covers the tokens)
- ✗ Don't fill large backgrounds with Red 700
- ✗ Don't use brand colors as status indicators (the §7 Brand status is the one exception), or more than one semantic color in a component
- ✗ Don't put red text on navy; in dark mode red text is Red 300

### Typography
- ✓ Barlow everywhere, Barlow Condensed for uppercase labels, mono for numbers in columns
- ✓ Self-host the fonts; use Arial / Arial Narrow where Barlow can't load
- ✓ Stick to the type scale (the marketing hero H1, §10, is the one size above it)
- ✗ Don't add weights outside the type scale and component specs, essential text below 14px (screen) or 9pt (print), italics for emphasis, or gray headings
- ✗ Don't set essential text, including timestamps and empty-value markers (`—`), in `--text-tertiary`

### Layout and components
- ✓ Use the 4px spacing scale, keep radius consistent within a component, and show loading states for async work
- ✓ Pair every status with a text label
- ✗ Don't mix rounded and sharp corners in one card, animate layout properties, use page-load entrance animations, or run any animation longer than 300ms

### Voice
- ✓ Be direct, specific and actionable, in the crew's own language
- ✗ Don't use "Oops!", emoji in errors, corporate jargon, or exploit real incidents
