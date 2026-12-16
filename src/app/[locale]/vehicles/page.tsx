import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { VehicleExplorer } from "@/components/vehicles/VehicleExplorer";
import { getDictionary, getVehicleSummaries } from "@/lib/data";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { parseFilters } from "@/lib/vehicle-filters";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { vehicles } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/vehicles",
    title: vehicles.page.title,
    description: vehicles.page.description,
  });
}

export default async function VehiclesPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const query = await searchParams;
  const initialFilters = parseFilters({
    get: (name) => {
      const value = query[name];
      return (Array.isArray(value) ? value[0] : value) ?? null;
    },
  });
  const { vehicles: copy, ui } = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        ui={ui}
        eyebrow={copy.page.eyebrow}
        title={copy.page.title}
        description={copy.page.description}
        crumbs={[{ label: copy.page.eyebrow }]}
        aos="fade-up"
      />
      <Container className="py-10 sm:py-14">
        <Notice className="mb-10">{copy.page.sampleNotice}</Notice>
        <VehicleExplorer
          vehicles={getVehicleSummaries(locale)}
          copy={{ filters: copy.filters, sort: copy.sort, results: copy.results, empty: copy.empty }}
          initialFilters={initialFilters}
        />
      </Container>
    </>
  );
}
