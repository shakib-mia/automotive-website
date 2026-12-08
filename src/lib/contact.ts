import { getDictionary, siteConfig } from "@/lib/data";
import { buildTelHref, isConfigured } from "@/lib/utils";
import type { Locale } from "@/types";

export interface ContactValue {
  text: string;
  href: string | null;
  configured: boolean;
}

export interface ContactDetails {
  phone: ContactValue;
  email: ContactValue;
  address: { lines: string[]; configured: boolean };
  hours: { rows: { days: string; time: string }[]; configured: boolean };
  whatsappNumber: string;
  whatsappConfigured: boolean;
}

/** Resolves contact info from config + locale JSON, falling back to labeled placeholders. */
export function getContactDetails(locale: Locale): ContactDetails {
  const { site } = getDictionary(locale);
  const { contact } = siteConfig;
  const hoursConfigured = site.hours.length > 0 && !site.hours.some((row) => row.days.startsWith("["));

  return {
    phone: isConfigured(contact.phone)
      ? { text: contact.phone, href: buildTelHref(contact.phone), configured: true }
      : { text: site.placeholders.phone, href: null, configured: false },
    email: isConfigured(contact.email)
      ? { text: contact.email, href: `mailto:${contact.email}`, configured: true }
      : { text: site.placeholders.email, href: null, configured: false },
    address: contact.addressVerified
      ? { lines: site.address, configured: true }
      : { lines: [site.placeholders.address], configured: false },
    hours: hoursConfigured
      ? { rows: site.hours, configured: true }
      : { rows: [{ days: site.placeholders.hours, time: "" }], configured: false },
    whatsappNumber: contact.whatsappNumber,
    whatsappConfigured: isConfigured(contact.whatsappNumber),
  };
}
