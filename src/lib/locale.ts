import type { Locale } from "@/types";

export const LOCALES: readonly Locale[] = ["en", "bn"];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** BCP-47 tags used for Intl formatting. */
export const INTL_LOCALE: Record<Locale, string> = {
  en: "en-BD",
  bn: "bn-BD",
};

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "bn";
}

/** Prefixes an internal path (e.g. "/vehicles") with the locale. */
export function localePath(locale: Locale, href: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  const clean = href === "/" ? "" : href.startsWith("/") ? href : `/${href}`;
  return `/${locale}${clean}`;
}

/** Replaces (or adds) the locale prefix of a pathname. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) segments.shift();
  return `/${[target, ...segments].join("/")}`;
}

export function pickLocalized(text: Record<Locale, string>, locale: Locale): string {
  return text[locale] ?? text[DEFAULT_LOCALE];
}

/** Replaces `{token}` placeholders in a template string. */
export function template(source: string, values: Record<string, string | number>): string {
  return source.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
