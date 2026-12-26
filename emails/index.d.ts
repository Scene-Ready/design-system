// Types for the email wrappers. Keep in step with emails/README.md and the wrappers' checks:
// `npm run check` compiles test/types/consumer.ts against this file.

/** The semantic status palette (BRANDING.md §7). */
export type EmailSeverity = "info" | "success" | "warning" | "danger" | "neutral";

/** A button or link: http, https or mailto. */
export interface EmailLink {
  label: string;
  url: string;
}

/** Policy email's footer opt-out. Leave it out of Transactional email. */
export interface EmailUnsubscribe {
  /** The one-click unsubscribe page for this email; http or https. */
  url: string;
  /** One line, replacing the account line: "You get this because you follow Shift changes in Platform." */
  reason: string;
  /** The recipient's notification settings; http or https. */
  manageUrl?: string | null;
}

/** The options every wrapper shares. */
export interface EmailShell {
  subject: string;
  /** Inbox preview snippet; defaults to `subject`. */
  previewText?: string;
  /**
   * Your hosted copy of scene-ready-email-header.png (BRANDING.md §11.2). One image for light
   * and dark, so never a brandmark with a transparent background.
   */
  logoUrl?: string;
  /** Footer support address; `""` leaves the support line out. */
  supportEmail?: string;
  /**
   * One line, replacing "You're receiving this because you have a Scene Ready account.", for
   * people who may not have one. `unsubscribe` brings its own, which wins.
   */
  reason?: string;
  unsubscribe?: EmailUnsubscribe | null;
}

export interface SimpleMessageInput extends EmailShell {
  headline: string;
  /** One paragraph, or several. */
  body: string | string[];
  cta: EmailLink;
  /** Adds "Hello, {name}." under the headline. */
  recipientName?: string;
  /** Secondary text under the button. */
  footnote?: string;
}

export interface IncidentAlertInput extends EmailShell {
  severity: EmailSeverity;
  /** Shown uppercase in the status strip. */
  badgeLabel: string;
  headline: string;
  summary: string;
  facts?: { label: string; value: string }[];
  cta?: EmailLink;
  /** A text link under the button. */
  secondaryCta?: EmailLink;
}

export interface DigestItem {
  title: string;
  description?: string;
  /** Makes the title a link. */
  url?: string;
  /** A small secondary line under the title, such as a time. */
  meta?: string;
  badge?: { label: string; severity: EmailSeverity };
}

export interface DigestInput extends EmailShell {
  headline: string;
  intro?: string;
  /** At least one section, each with at least one item. */
  sections: { title: string; items: DigestItem[] }[];
  cta?: EmailLink;
}

/** Each returns a complete HTML document and throws `TypeError` on input it rejects. */
export function wrapSimpleMessage(input: SimpleMessageInput): string;
export function wrapIncidentAlert(input: IncidentAlertInput): string;
export function wrapDigest(input: DigestInput): string;
