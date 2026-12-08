import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { CtaBand } from "@/components/shared/CtaBand";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { getDictionary } from "@/lib/data";
import { formatNumber } from "@/lib/format";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { services } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/services",
    title: services.hero.eyebrow,
    description: services.hero.description,
  });
}

export default async function ServicesPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { services, ui } = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        ui={ui}
        eyebrow={services.hero.eyebrow}
        title={services.hero.title}
        description={services.hero.description}
        crumbs={[{ label: services.hero.eyebrow }]}
      />

      <Container className="py-14 sm:py-20">
        <Notice tone="warning" className="mb-12">
          {services.notice}
        </Notice>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, index) => (
            <li key={service.id}>
              <ServiceCard service={service} index={index} locale={locale} />
            </li>
          ))}
        </ul>
      </Container>

      <section className="border-t border-line bg-paper py-20 sm:py-24">
        <Container>
          <SectionHeading title={services.process.title} />
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {services.process.steps.map((step, index) => (
              <li key={step.title} className="border-t border-navy pt-6">
                <span className="text-sm font-bold tabular-nums text-racing-dark">
                  {locale === "en" ? "0" : "০"}
                  {formatNumber(index + 1, locale)}
                </span>
                <h3 className="mt-4 text-xl font-extrabold tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand locale={locale} cta={services.cta} />
    </>
  );
}
