import { INTL_LOCALE } from "@/lib/locale";
import type { Locale } from "@/types";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Converts Latin digits in a string to Bangla digits when locale is "bn". */
export function localizeDigits(value: string, locale: Locale): string {
  if (locale !== "bn") return value;
  return value.replace(/[0-9]/g, (digit) => BN_DIGITS[Number(digit)]);
}

/** Converts Bangla digits to Latin digits (for validation and URLs). */
export function toLatinDigits(value: string): string {
  return value.replace(/[০-৯]/g, (digit) => String(BN_DIGITS.indexOf(digit)));
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale]).format(value);
}

export function formatYear(value: number, locale: Locale): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale], { useGrouping: false }).format(value);
}

/** Formats an amount as Bangladeshi Taka, e.g. "৳ 28,50,000" / "৳ ২৮,৫০,০০০". */
export function formatPrice(value: number, locale: Locale, symbol = "৳"): string {
  return `${symbol} ${formatNumber(value, locale)}`;
}

export function formatDate(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value));
}
