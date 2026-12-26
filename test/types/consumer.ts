// Compiled by `tsc -p test/types` in `npm run check`: a consumer's view of the package's types.
// Each @ts-expect-error is input the wrappers reject at runtime; tsc fails if one stops erroring.
import { wrapDigest, wrapIncidentAlert, wrapSimpleMessage } from "@scene-ready/design-system";
import type { EmailSeverity, SimpleMessageInput } from "@scene-ready/design-system/emails";

const html: string = wrapSimpleMessage({
  subject: "Reset your password",
  headline: "Reset your password",
  body: ["One.", "Two."],
  cta: { label: "Reset Password", url: "https://auth.sceneready.app/reset" },
  recipientName: "Capt. Reyes",
  footnote: "Expires in 30 minutes.",
  previewText: "Use this link",
  logoUrl: "https://auth.sceneready.app/scene-ready-email-header.png",
  supportEmail: "",
  reason: "You're receiving this because this address was entered on sceneready.tech.",
});

wrapIncidentAlert({
  subject: "Callout dispatched",
  severity: "info",
  badgeLabel: "Callout dispatched",
  headline: "Structure fire",
  summary: "Engine 12 dispatched.",
  facts: [{ label: "Apparatus", value: "Engine 12" }],
  cta: { label: "Acknowledge Response", url: "https://platform.sceneready.app/c/1/ack" },
  secondaryCta: { label: "Open incident", url: "https://platform.sceneready.app/c/1" },
});

wrapDigest({
  subject: "Daily digest",
  headline: "Daily digest",
  intro: "Here's what happened.",
  sections: [
    {
      title: "Apparatus",
      items: [{ title: "Ladder 4", description: "Pump fault.", url: "https://x.test", meta: "08:00", badge: { label: "Out of service", severity: "danger" } }],
    },
  ],
  cta: { label: "Open Dashboard", url: "https://platform.sceneready.app" },
  unsubscribe: {
    url: "https://notifications.sceneready.app/u/t",
    reason: "You get this because you follow the Daily digest in Platform.",
    manageUrl: "https://platform.sceneready.app/settings/notifications",
  },
});

const severity: EmailSeverity = "neutral";
const minimal: SimpleMessageInput = { subject: "s", headline: "h", body: "b", cta: { label: "l", url: "https://x.test" } };
void [html, severity, minimal];

// @ts-expect-error a severity outside the semantic palette
wrapIncidentAlert({ subject: "s", severity: "critical", badgeLabel: "b", headline: "h", summary: "s" });
// @ts-expect-error the simple message's button is required
wrapSimpleMessage({ subject: "s", headline: "h", body: "b" });
// @ts-expect-error unsubscribe needs a reason
wrapDigest({ subject: "s", headline: "h", sections: [], unsubscribe: { url: "https://x.test" } });
// @ts-expect-error every wrapper needs a subject
wrapDigest({ headline: "h", sections: [] });
