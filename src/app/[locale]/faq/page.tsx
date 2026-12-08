import type { Metadata } from "next";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { Container } from "@/components/shared/Container";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { getDictionary } from "@/lib/data";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { faq } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/faq",
    title: faq.hero.title,
    description: faq.hero.description,
  });
}

export default async function FaqPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { faq, ui } = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        ui={ui}
        eyebrow={faq.hero.eyebrow}
        title={faq.hero.title}
        description={faq.hero.description}
        crumbs={[{ label: faq.hero.eyebrow }]}
      />
      <Container className="space-y-16 py-14 sm:py-20">
        {faq.categories.map((category) => (
          <section key={category.id} aria-labelledby={`faq-${category.id}`} className="grid gap-6 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
            <h2 id={`faq-${category.id}`} className="text-2xl font-extrabold tracking-tight lg:sticky lg:top-28 lg:self-start">
              {category.title}
            </h2>
            <FAQAccordion items={category.items} idPrefix={`faq-${category.id}`} />
          </section>
        ))}
      </Container>
      <CtaBand locale={locale} cta={faq.cta} />
    </>
  );
}
