import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locale";
import type { Locale } from "@/types";

/** Resolves the `[locale]` route param, or renders the 404 page for invalid values. */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
