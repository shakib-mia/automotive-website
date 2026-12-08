import Link from "next/link";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { Container } from "@/components/shared/Container";
import { buttonStyles } from "@/components/shared/Buttons";
import { getDictionary, siteConfig } from "@/lib/data";
import { localePath } from "@/lib/locale";
import type { Locale } from "@/types";

export function SiteHeader({ locale }: { locale: Locale }) {
  const { site, navigation } = getDictionary(locale);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Container className="relative flex h-[72px] items-center justify-between gap-6">
        <Link href={localePath(locale, "/")} className="flex items-center gap-3" aria-label={site.name}>
          <span
            aria-hidden="true"
            className="relative grid size-10 place-items-center rounded-md bg-navy text-sm font-extrabold tracking-wider text-white"
          >
            {siteConfig.logo.mark}
            <span className="absolute -bottom-0.5 left-2 right-2 h-0.5 bg-racing" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-navy">{site.name}</span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-muted sm:block">
              {site.tagline}
            </span>
          </span>
        </Link>

        <DesktopNavigation links={navigation.main} />

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <LanguageSwitcher />
          </div>
          <Link
            href={localePath(locale, navigation.cta.href)}
            className={buttonStyles("primary", "hidden px-5 py-2.5 lg:inline-flex")}
          >
            {navigation.cta.label}
          </Link>
          <MobileNavigation links={navigation.main} cta={navigation.cta} />
        </div>
      </Container>
    </header>
  );
}
