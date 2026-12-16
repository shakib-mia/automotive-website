import type { Metadata } from "next";
import {
  BrandsSection,
  FaqPreviewSection,
  FeaturedSection,
  HeroSection,
  PartsSection,
  PromoSection,
  ServicesSection,
  TrustSection,
  WhySection,
} from "@/components/home/HomeSections";
import { CtaBand } from "@/components/shared/CtaBand";
import { getBrandStats, getDictionary, getFeaturedParts, getFeaturedVehicles } from "@/lib/data";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { site, home } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/",
    title: `${site.name} — ${site.tagline}`,
    description: home.hero.description,
    absoluteTitle: true,
    image: home.hero.image.src,
    imageAlt: home.hero.image.alt,
  });
}

export default async function HomePage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { home, services, faq, ui } = getDictionary(locale);

  return (
    <>
      <HeroSection locale={locale} data={home.hero} />
      <FeaturedSection
        locale={locale}
        ui={ui}
        data={home.featured}
        vehicles={getFeaturedVehicles(locale, home.featured.count)}
      />
      <WhySection locale={locale} data={home.why} />
      <ServicesSection
        locale={locale}
        ui={ui}
        data={home.services}
        services={services.items.slice(0, home.services.count)}
      />
      <BrandsSection locale={locale} data={home.brands} brands={getBrandStats(locale)} />
      <TrustSection locale={locale} data={home.trust} />
      <PartsSection
        locale={locale}
        ui={ui}
        data={home.parts}
        parts={getFeaturedParts(locale, home.parts.count)}
      />
      <PromoSection locale={locale} data={home.promo} />
      <FaqPreviewSection
        locale={locale}
        ui={ui}
        data={home.faq}
        items={faq.categories.flatMap((category) => category.items).slice(0, home.faq.count)}
      />
      <CtaBand locale={locale} cta={home.contactCta} />
    </>
  );
}
