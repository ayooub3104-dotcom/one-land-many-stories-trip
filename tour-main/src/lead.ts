// Sends visitors to /thank-you after they contact us on WhatsApp or send a form.
// That page is where Google Ads / Meta count a conversion.

export const THANK_YOU_PATH = "/thank-you";
export const LEAD_EVENT = "olms:lead";

export type LeadSource = "whatsapp" | "form" | "hammam_form";

const WHATSAPP_HREF = /^(https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\/|whatsapp:)/i;

export function isWhatsAppHref(href: string | null | undefined): boolean {
  return !!href && WHATSAPP_HREF.test(href);
}

/** Asks the app shell to open the thank-you page (it listens for LEAD_EVENT). */
export function reportLead(source: LeadSource) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<LeadSource>(LEAD_EVENT, { detail: source }));
}
