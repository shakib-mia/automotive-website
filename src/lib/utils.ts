import { toLatinDigits } from "@/lib/format";

export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

export function isConfigured(value: string | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** Returns digits only (for wa.me), or "" when no usable number is given. */
export function normalizeWhatsappNumber(value: string): string {
  return toLatinDigits(value).replace(/\D/g, "");
}

export function buildWhatsappUrl(number: string, message: string): string | null {
  const digits = normalizeWhatsappNumber(number);
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function absoluteUrl(base: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${base.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}
