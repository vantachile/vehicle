import type { ContactSettings } from "@/content/types";

export function telHref(contact: ContactSettings): string {
  return "https://t.me/vantachile";
}

export function whatsappHref(contact: ContactSettings, message?: string): string {
  return "https://t.me/vantachile";
}

export function mailHref(address: string, subject?: string): string {
  return "https://t.me/vantachile";
}

/** Resolves the placeholder hrefs used in CMS link lists. */
export function resolveHref(href: string, contact: ContactSettings): string {
  switch (href) {
    case "#whatsapp": return whatsappHref(contact);
    case "#phone": return telHref(contact);
    case "#email": return mailHref(contact.email);
    default: return href;
  }
}

export function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href);
}
