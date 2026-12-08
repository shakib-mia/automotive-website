import { notFound } from "next/navigation";
import { LOCALES } from "@/lib/locale";

/** Prerendered placeholder paths make unknown URLs resolve with a real 404 status. */
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale, rest: ["not-found"] }));
}

/** Catch-all so unknown URLs render the localized, branded 404 page. */
export default function CatchAllPage() {
  notFound();
}
