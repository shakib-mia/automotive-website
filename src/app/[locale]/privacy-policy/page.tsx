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
    path: "/privacy-policy",
    title: legal.privacy.title,
    description: legal.privacy.description,
  });
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { legal, ui } = getDictionary(locale);
  return <LegalDocument locale={locale} ui={ui} doc={legal.privacy} draftBadge={legal.draftBadge} />;
}
