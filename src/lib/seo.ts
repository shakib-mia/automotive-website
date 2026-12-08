import type { Metadata } from "next";
import { getDictionary, siteConfig } from "@/lib/data";
import { localePath, template } from "@/lib/locale";
import { absoluteUrl } from "@/lib/utils";
import type { Locale } from "@/types";

interface MetaInput {
  locale: Locale;
  /** Path without locale prefix, e.g. "/vehicles". */
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  /** Use the title as-is instead of the site title template. */
  absoluteTitle?: boolean;
}

const OG_LOCALE: Record<Locale, string> = { en: "en_BD", bn: "bn_BD" };

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  imageAlt,
  absoluteTitle,
}: MetaInput): Metadata {
  const site = getDictionary(locale).site;
  const fullTitle = absoluteTitle ? title : template(site.seo.titleTemplate, { title });
  const canonical = localePath(locale, path);
  const ogImage = absoluteUrl(siteConfig.siteUrl, image ?? siteConfig.ogImage);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical,
      languages: {
        en: localePath("en", path),
        bn: localePath("bn", path),
        "x-default": localePath(siteConfig.defaultLocale, path),
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: site.name,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[locale === "en" ? "bn" : "en"],
      type: "website",
      images: [{ url: ogImage, alt: imageAlt ?? site.seo.ogImageAlt }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
