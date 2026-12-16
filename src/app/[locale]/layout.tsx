import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LocaleProvider } from "@/components/shared/LocaleProvider";
import { ScrollAnimations } from "@/components/shared/ScrollAnimations";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { getDictionary, siteConfig } from "@/lib/data";
import { LOCALES } from "@/lib/locale";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";
import "../globals.css";

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { site } = getDictionary(locale);
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    ...buildMetadata({
      locale,
      path: "/",
      title: `${site.name} — ${site.tagline}`,
      description: site.description,
      absoluteTitle: true,
    }),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const locale = await resolveLocale(params);
  const { ui } = getDictionary(locale);

  return (
    <html lang={locale}>
      <body className="flex min-h-screen flex-col">
        <SmoothScroll />
        <ScrollAnimations />
        <LocaleProvider locale={locale} ui={ui}>
          <a
            href="#main"
            className="sr-only z-50 rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {ui.skipToContent}
          </a>
          <SiteHeader locale={locale} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </LocaleProvider>
      </body>
    </html>
  );
}
