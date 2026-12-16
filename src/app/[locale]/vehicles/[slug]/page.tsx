import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Notice } from "@/components/shared/Notice";
import { RelatedVehicles } from "@/components/vehicles/RelatedVehicles";
import { VehicleGallery } from "@/components/vehicles/VehicleGallery";
import { VehicleInquiry } from "@/components/vehicles/VehicleInquiry";
import { VehicleSpecifications } from "@/components/vehicles/VehicleSpecifications";
import { getDictionary, getRelatedVehicles, getVehicleDetail, getVehicleRecords, siteConfig } from "@/lib/data";
import { LOCALES, localePath, template } from "@/lib/locale";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => getVehicleRecords().map((record) => ({ locale, slug: record.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const detail = getVehicleDetail(slug, locale);
  if (!detail) return {};
  const { summary } = detail;
  return buildMetadata({
    locale,
    path: `/vehicles/${slug}`,
    title: `${summary.title} (${summary.yearLabel})`,
    description: `${detail.description} ${summary.priceLabel}`,
    image: detail.images[0]?.src,
    imageAlt: detail.images[0]?.alt,
  });
}

export default async function VehicleDetailPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const detail = getVehicleDetail(slug, locale);
  if (!detail) notFound();

  const { vehicles: copy, ui } = getDictionary(locale);
  const { summary } = detail;
  const related = getRelatedVehicles(slug, locale, 3);
  const whatsappMessage = template(copy.detail.whatsappMessage, {
    vehicle: summary.title,
    year: summary.yearLabel,
    price: summary.priceLabel,
    url: absoluteUrl(siteConfig.siteUrl, localePath(locale, `/vehicles/${slug}`)),
  });

  return (
    <>
      <section className="border-b border-line bg-paper">
        <Container className="py-6">
          <Breadcrumbs
            locale={locale}
            label={ui.breadcrumbs.label}
            homeLabel={ui.breadcrumbs.home}
            items={[{ label: copy.page.eyebrow, href: "/vehicles" }, { label: summary.title }]}
            aos="fade-up"
          />
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <header className="mb-8 max-w-3xl" data-aos="fade-up" data-aos-delay={100}>
          <p className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-racing-dark">
            <span aria-hidden="true" className="h-px w-8 bg-racing" />
            {summary.brandLabel} · {summary.model}
            {summary.featured ? (
              <span className="rounded-[4px] bg-racing-dark px-2 py-0.5 text-[11px] tracking-wider text-white">
                {ui.common.featured}
              </span>
            ) : null}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {summary.title} <span className="text-muted">{summary.yearLabel}</span>
          </h1>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div className="min-w-0 space-y-12">
            <div data-aos="fade-up" data-aos-delay={200}>
              <VehicleGallery
                images={detail.images}
                copy={{
                  gallery: copy.detail.gallery,
                  prev: copy.detail.galleryPrev,
                  next: copy.detail.galleryNext,
                  thumb: copy.detail.galleryThumb,
                }}
              />
              <p className="mt-3 text-sm text-muted">{copy.detail.imageNotice}</p>
            </div>
            <div data-aos="fade-up" data-aos-delay={300}>
              <VehicleSpecifications detail={detail} copy={copy.detail} />
            </div>
          </div>

          <div className="space-y-5" data-aos="fade-up" data-aos-delay={400}>
            <VehicleInquiry
              locale={locale}
              slug={slug}
              priceLabel={detail.priceLabel}
              whatsappMessage={whatsappMessage}
              copy={copy.detail}
              ui={ui}
              whatsappPlaceholder={ui.common.configNotice}
            />
            {summary.sample ? <Notice tone="warning">{copy.detail.sampleNotice}</Notice> : null}
          </div>
        </div>
      </Container>

      <RelatedVehicles
        vehicles={related}
        title={copy.detail.related}
        description={copy.detail.relatedDescription}
      />
    </>
  );
}
