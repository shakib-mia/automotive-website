import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { PartsExplorer } from "@/components/parts/PartsExplorer";
import { getDictionary, getPartSummaries } from "@/lib/data";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import { parsePartFilters } from "@/lib/part-filters";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { parts } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/parts",
    title: parts.page.title,
    description: parts.page.description,
  });
}

export default async function PartsPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const query = await searchParams;
  const initialFilters = parsePartFilters({
    get: (name) => {
      const value = query[name];
      return (Array.isArray(value) ? value[0] : value) ?? null;
    },
  });
  const { parts: copy, ui } = getDictionary(locale);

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
        <PartsExplorer
          parts={getPartSummaries(locale)}
          copy={{
            filters: copy.filters,
            sort: copy.sort,
            results: copy.results,
            empty: copy.empty,
            enums: copy.enums,
          }}
          initialFilters={initialFilters}
        />
      </Container>
    </>
  );
}