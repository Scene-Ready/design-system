# `@scene-ready/design-system/emails`

Themed email shells for Scene Ready services. Three wrappers cover the three email patterns we actually send:

| Wrapper              | Use cases                                                                  |
| -------------------- | -------------------------------------------------------------------------- |
| `wrapSimpleMessage`  | Password reset, email verification, account confirmation, simple notices.  |
| `wrapIncidentAlert`  | Callout dispatched, apparatus out of service, certification expiring.      |
| `wrapDigest`         | Daily digest, weekly recap, shift summary — multi-section content.         |

Each function takes a structured input object and returns a complete HTML document string ready to hand to your MTA (SES, SendGrid, Postmark, etc.).

## Install

```sh
npm install https://codeload.github.com/Scene-Ready/design-system/tar.gz/refs/tags/v0.33.0
```

The wrappers have no runtime dependencies. They run in a Cloudflare Worker, in Node, or anywhere else with plain JavaScript.

They ship TypeScript types (`emails/index.d.ts`): `SimpleMessageInput`, `IncidentAlertInput`, `DigestInput`, the shared `EmailShell`, `EmailLink`, `EmailUnsubscribe` and `EmailSeverity`. Import them from `@scene-ready/design-system` rather than declaring your own.

## How they're built

The templates are MJML (`scripts/email-source.js`), compiled when the package is built, not when an email is sent. `npm run build:emails` compiles each piece (the document shell, the card, the severity strip, a button, a heading…) to HTML in `emails/compiled.js`, which is committed. At send time the wrappers escape the input and put it into those pieces' slots.

After changing a template or `emails/tokens.js`, run `npm run build:emails` and commit `emails/compiled.js`. `npm run check` fails if it's out of date, and its tests check that each wrapper's output matches what `mjml` makes of the whole document.

## Usage

`wrapIncidentAlert` opens with the status strip and puts its buttons above the facts, so both are on a phone's first screen; the logo closes the email. The other two open with the logo.

```js
import { wrapSimpleMessage, wrapIncidentAlert, wrapDigest } from "@scene-ready/design-system";

const html = wrapSimpleMessage({
  subject: "Reset your Scene Ready password",
  recipientName: "Capt. Reyes",
  headline: "Reset your password",
  body: "We received a request to reset the password for your Scene Ready account.",
  cta: { label: "Reset Password", url: "https://auth.sceneready.app/reset?t=..." },
  footnote: "This link expires in 30 minutes. If you didn't request this, ignore this email.",
});
```

```js
const html = wrapIncidentAlert({
  subject: "Callout dispatched — Engine 12",
  severity: "info",                      // the state's §7 tone: "info" | "success" | "warning" | "danger" | "neutral"
  badgeLabel: "Callout dispatched",
  headline: "Structure fire — 1421 Birch St",
  summary: "Engine 12 dispatched at 14:03. Acknowledge to confirm response.",
  facts: [
    { label: "Apparatus", value: "Engine 12" },
    { label: "Crew On Duty", value: "Reyes, Doan, Park" },
    { label: "Dispatched", value: "14:03 PDT" },
  ],
  cta: { label: "Acknowledge Response", url: "https://platform.sceneready.app/c/8821/ack" },
  secondaryCta: { label: "Open incident", url: "https://platform.sceneready.app/c/8821" },
});
```

```js
const html = wrapDigest({
  subject: "Daily digest — May 4",
  headline: "Daily digest — May 4",
  intro: "3 callouts closed, 1 apparatus out of service, 2 certs expiring.",
  sections: [
    {
      title: "Callouts",
      items: [
        {
          title: "Structure fire — 1421 Birch St",
          url: "https://platform.sceneready.app/c/8821",
          meta: "14:03 PDT — Engine 12",
          description: "Single-family residence. Suppressed in 22 minutes.",
          badge: { label: "Closed", severity: "success" },
        },
      ],
    },
  ],
  cta: { label: "Open Dashboard", url: "https://platform.sceneready.app" },
});
```

## API

All three functions share these optional fields:

| Field          | Type     | Default                                                    | Notes                                                       |
| -------------- | -------- | ---------------------------------------------------------- | ----------------------------------------------------------- |
| `previewText`  | `string` | falls back to `subject`                                    | Inbox preview snippet.                                      |
| `logoUrl`      | `string` | pinned-tag PNG on `raw.githubusercontent.com`              | Your copy of `scene-ready-email-header.png`. **Self-host in production.** |
| `supportEmail` | `string` | `support@sceneready.tech`                                  | Footer support link; pass `""` to omit.                     |
| `reason`       | `string` | "You're receiving this because you have a Scene Ready account." | The footer's why-you-got-this line. Set it when the recipient may have no account. |
| `unsubscribe`  | `{ url, reason, manageUrl? }` | none                                  | Policy email only; see below.                               |

`unsubscribe` puts an opt-out in the footer of Policy email (notifications the recipient's Preferences decide). Its `reason` replaces the footer's why-you-got-this line, for example "You get this because you follow Shift changes in Platform."; under it come an "Unsubscribe" link to `url` (the one-click unsubscribe page) and, when `manageUrl` is given, a "Manage notifications" link to the recipient's settings. Both URLs must be http or https; leave `manageUrl` out (or `null`) to show only Unsubscribe. Leave `unsubscribe` out of Transactional email (verification, password reset, invitations). The wrappers render HTML only; the caller writes the plain-text part and any `List-Unsubscribe` headers.

The default logo URL points at this repo's git tag — convenient for development, but in production you should host `scene-ready-email-header.png` yourself and pass its URL. `raw.githubusercontent.com` is rate-limited and not optimized for email-client image caching.

### `wrapSimpleMessage(input)`

| Field           | Required | Type                  | Notes                                |
| --------------- | -------- | --------------------- | ------------------------------------ |
| `subject`       | yes      | `string`              | `<title>` + previewText fallback.    |
| `headline`      | yes      | `string`              | h1 above the body.                   |
| `body`          | yes      | `string \| string[]`  | Each entry becomes a `<p>`.          |
| `cta`           | yes      | `{ label, url }`      | Red 700 button, with the URL shown below it as a fallback link. |
| `recipientName` | no       | `string`              | "Hello, {name}." line under the headline, if provided. |
| `footnote`      | no       | `string`              | Secondary 14px text under the CTA.   |

### `wrapIncidentAlert(input)`

| Field          | Required | Type                                | Notes                                                                |
| -------------- | -------- | ----------------------------------- | -------------------------------------------------------------------- |
| `subject`      | yes      | `string`                            |                                                                      |
| `severity`     | yes      | `"info" \| "success" \| "warning" \| "danger" \| "neutral"` | Drives the strip's color. Use the state's tone in BRANDING.md §7: a dispatched callout is `info`, as in the app. |
| `badgeLabel`   | yes      | `string`                            | Rendered uppercase in Barlow Condensed.                              |
| `headline`     | yes      | `string`                            |                                                                      |
| `summary`      | yes      | `string`                            | Lead paragraph.                                                      |
| `facts`        | no       | `Array<{ label, value }>`           | Two-column key/value table (Apparatus, Crew, Location, Time, etc.). |
| `cta`          | no       | `{ label, url }`                    | Primary CTA button.                                                  |
| `secondaryCta` | no       | `{ label, url }`                    | Inline text link beneath the button.                                 |

### `wrapDigest(input)`

| Field      | Required | Type                          | Notes                                          |
| ---------- | -------- | ----------------------------- | ---------------------------------------------- |
| `subject`  | yes      | `string`                      |                                                |
| `headline` | yes      | `string`                      |                                                |
| `sections` | yes      | `Section[]` (non-empty)       | See shape below.                               |
| `intro`    | no       | `string`                      | Lead paragraph above the first section.        |
| `cta`      | no       | `{ label, url }`              | Footer CTA button.                             |

```ts
type Section = {
  title: string;
  items: Array<{
    title: string;
    description?: string;
    url?: string;                              // makes title a link
    meta?: string;                             // small grey line under title
    badge?: { label: string; severity: "info" | "success" | "warning" | "danger" | "neutral" };
  }>;
};
```

## Theming

Light is the default (inline styles, full backward compatibility). Dark activates automatically in clients that respect the recipient's color-scheme preference:

| Client                                | Dark mode behavior                                              |
| ------------------------------------- | --------------------------------------------------------------- |
| Apple Mail (macOS, iOS, iPadOS)       | Full `prefers-color-scheme` support — surfaces, text, accents flip. |
| Outlook for iOS / Outlook.com web     | `[data-ogsc]` selectors handle it — same flip.                  |
| Outlook 2019+ (Windows desktop)       | Honors `prefers-color-scheme` in Outlook 365 modern builds.     |
| Thunderbird                           | Full `prefers-color-scheme` support.                            |
| Gmail (web, Android, iOS)             | Partial auto-inversion. `[data-ogsc]` covers Gmail iOS.         |
| Outlook 2016/2019 (Word renderer)     | Stays light. SVG images don't render, so the logo is a PNG. |
| Older clients                         | Stay light. Acceptable.                                         |

Colors follow the dark-mode table in `BRANDING.md` §9.4: links lift to Red 300 while the button stays Red 700, status text switches to its dark-mode tone, and surfaces flip to Navy 900 / Navy 700. The logo doesn't change: it's one opaque image, the reversed lockup on Navy 700, in light and dark. Gmail recolors an email's backgrounds and text but ignores our dark styles and leaves images alone, so a navy logo on a transparent background was unreadable there.

## Voice

Email copy must follow the Scene Ready voice rules from `BRANDING.md`:

- Active voice, direct.
- Fire/EMS/SAR terminology naturally — "On Duty", "Crew", "Apparatus", "Callout".
- **No "Oops!" or "Uh oh!"** — this is software used during emergencies.
- Specific, actionable error and instruction copy.

## Preview locally

```sh
npm run preview:emails
# wrote dist/preview-simple.html
# wrote dist/preview-incident.html
# wrote dist/preview-digest.html
```

Open the files in a browser. To preview dark mode without sending the email:

- **macOS Safari**: System Settings → Appearance → Dark.
- **Chrome / Edge DevTools**: Rendering panel → "Emulate CSS media feature prefers-color-scheme" → "dark".

For real-client verification (Gmail, Apple Mail, Outlook desktop, Outlook iOS) you must send the rendered HTML through an MTA — there is no substitute. Do this before tagging a release.

## Security

- All interpolated text is HTML-escaped.
- All URLs are validated with `new URL()` and rejected unless `http:`, `https:`, or `mailto:`. `javascript:` and `data:` schemes throw.
- Wrappers throw `TypeError` with a specific field name on missing/invalid input — they never silently render broken email.
