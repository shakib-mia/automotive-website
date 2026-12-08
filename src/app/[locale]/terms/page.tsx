import type { Metadata } from "next";
import { LegalDocument } from "@/components/shared/LegalDocument";
import { getDictionary } from "@/lib/data";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { legal } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/terms",
    title: legal.terms.title,
    description: legal.terms.description,
  });
}

export default async function TermsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { legal, ui } = getDictionary(locale);
  return <LegalDocument locale={locale} ui={ui} doc={legal.terms} draftBadge={legal.draftBadge} />;
}
