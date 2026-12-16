import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { PrimaryButton, SecondaryButton } from "@/components/shared/Buttons";
import { Container } from "@/components/shared/Container";
import { Icon } from "@/components/shared/Icon";
import { SafeImage } from "@/components/shared/SafeImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { PartCard } from "@/components/parts/PartCard";
import { formatNumber } from "@/lib/format";
import { localePath, template } from "@/lib/locale";
import type { BrandStat, FaqItem, HomeData, Locale, PartSummary, ServiceItem, UiData, VehicleSummary } from "@/types";

interface Base {
  locale: Locale;
}

function stepNumber(index: number, locale: Locale): string {
  return `${locale === "en" ? "0" : "০"}${formatNumber(index + 1, locale)}`;
}

export function HeroSection({ locale, data }: Base & { data: HomeData["hero"] }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 -z-10">
        <SafeImage src={data.image.src} alt={data.image.alt} sizes="100vw" priority />
        <div aria-hidden="true" className="absolute inset-0 bg-navy/65" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy via-navy/55 to-transparent" />
      </div>

      <Container className="flex min-h-[78vh] flex-col justify-end pb-10 pt-24 sm:pb-14 lg:min-h-[88vh]">
        <div className="max-w-3xl">
          <p className="flex animate-rise items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-racing">
            <span aria-hidden="true" className="h-px w-10 bg-racing" />
            {data.eyebrow}
          </p>
          <h1 className="mt-6 animate-rise text-4xl font-extrabold leading-[1.08] tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-7xl">
            {data.title}
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">
            {data.description}
          </p>
          <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <PrimaryButton locale={locale} href={data.primary.href} arrow>
              {data.primary.label}
            </PrimaryButton>
            <SecondaryButton locale={locale} href={data.secondary.href} onDark>
              {data.secondary.label}
            </SecondaryButton>
          </div>
        </div>

        <ul className="mt-14 grid gap-3 border-t border-white/20 pt-6 text-sm font-medium text-white/80 sm:grid-cols-3">
          {data.badges.map((badge) => (
            <li key={badge} className="flex items-center gap-2.5">
              <Check aria-hidden="true" className="size-4 text-racing" />
              {badge}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function FeaturedSection({
  locale,
  ui,
  data,
  vehicles,
}: Base & { ui: UiData; data: HomeData["featured"]; vehicles: VehicleSummary[] }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
          <Link
            href={localePath(locale, "/vehicles")}
            className="inline-flex items-center gap-2 text-sm font-bold text-navy underline-offset-4 hover:text-racing-dark hover:underline"
          >
            {ui.cta.viewAllVehicles}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <VehicleGrid vehicles={vehicles} className="mt-12 lg:grid-cols-2 xl:grid-cols-4" priorityCount={0} />
      </Container>
    </section>
  );
}

export function WhySection({ locale, data }: Base & { data: HomeData["why"] }) {
  return (
    <section className="border-y border-line bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => (
            <li key={item.title} className="bg-white p-8" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="flex items-center justify-between">
                <span className="text-navy">
                  <Icon name={item.icon} className="size-7" />
                </span>
                <span aria-hidden="true" className="text-sm font-bold tabular-nums text-racing-dark">
                  {stepNumber(index, locale)}
                </span>
              </div>
              <h3 className="mt-8 text-lg font-extrabold tracking-tight text-navy">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ServicesSection({
  locale,
  ui,
  data,
  services,
}: Base & { ui: UiData; data: HomeData["services"]; services: ServiceItem[] }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
          <Link
            href={localePath(locale, "/services")}
            className="inline-flex items-center gap-2 text-sm font-bold text-navy underline-offset-4 hover:text-racing-dark hover:underline"
          >
            {ui.cta.viewAllServices}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.id} data-aos="fade-up" data-aos-delay={index * 100}>
              <ServiceCard service={service} index={index} locale={locale} showPoints={false} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function BrandsSection({ locale, data, brands }: Base & { data: HomeData["brands"]; brands: BrandStat[] }) {
  return (
    <section className="border-t border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
          {brands.map((brand, index) => (
            <li key={brand.brand} className="bg-white" data-aos="fade-up" data-aos-delay={index * 50}>
              <Link
                href={`${localePath(locale, "/vehicles")}?brand=${encodeURIComponent(brand.brand)}`}
                className="group flex h-full flex-col justify-between gap-6 p-6 transition-colors hover:bg-navy hover:text-white focus-visible:outline-offset-[-3px]"
              >
                <span className="text-xl font-extrabold tracking-tight">{brand.label}</span>
                <span className="text-xs font-medium text-muted group-hover:text-white/70">
                  {template(data.countLabel, { count: formatNumber(brand.count, locale) })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function TrustSection({ locale, data }: Base & { data: HomeData["trust"] }) {
  return (
    <section className="on-dark bg-navy py-20 text-white sm:py-28">
      <Container>
        <SectionHeading dark eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {data.steps.map((step, index) => (
            <li key={step.title} className="border-t border-white/20 pt-6" data-aos="fade-up" data-aos-delay={index * 100}>
              <span className="text-sm font-bold tabular-nums text-racing">{stepNumber(index, locale)}</span>
              <h3 className="mt-4 text-xl font-extrabold tracking-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-2xl text-sm text-white/55">{data.disclaimer}</p>
      </Container>
    </section>
  );
}

export function PromoSection({ locale, data }: Base & { data: HomeData["promo"] }) {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-steel lg:aspect-[5/4]" data-aos="fade-right" data-aos-delay={100}>
          <SafeImage src={data.image.src} alt={data.image.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div data-aos="fade-left" data-aos-delay={200}>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {data.points.map((point, index) => (
              <li key={point} className="flex items-start gap-3 border-t border-line pt-3 text-charcoal" data-aos="fade-up" data-aos-delay={index * 100}>
                <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-racing-dark" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10" data-aos="fade-up" data-aos-delay={300}>
            <PrimaryButton locale={locale} href={data.cta.href} arrow>
              {data.cta.label}
            </PrimaryButton>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FaqPreviewSection({
  locale,
  ui,
  data,
  items,
}: Base & { ui: UiData; data: HomeData["faq"]; items: FaqItem[] }) {
  return (
    <section className="border-t border-line bg-paper py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div data-aos="fade-up">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
          <Link
            href={localePath(locale, "/faq")}
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-navy underline-offset-4 hover:text-racing-dark hover:underline"
          >
            {ui.cta.viewAllFaq}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div data-aos="fade-up" data-aos-delay={100}>
          <FAQAccordion items={items} idPrefix="home-faq" defaultOpen={[0]} />
        </div>
      </Container>
    </section>
  );
}

export function PartsSection({
  locale,
  ui,
  data,
  parts,
}: Base & { ui: UiData; data: HomeData["parts"]; parts: PartSummary[] }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} description={data.description} aos="fade-up" />
          <Link
            href={localePath(locale, "/parts")}
            className="inline-flex items-center gap-2 text-sm font-bold text-navy underline-offset-4 hover:text-racing-dark hover:underline"
          >
            {ui.cta.viewAllParts}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((part, idx) => (
            <div key={part.slug} data-aos="fade-up" data-aos-delay={idx * 100}>
              <PartCard part={part} priority={idx < 4} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
