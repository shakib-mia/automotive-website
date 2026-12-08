"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Languages } from "lucide-react";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { LOCALES, LOCALE_COOKIE, switchLocalePath, template } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

const SHORT_LABEL: Record<Locale, string> = { en: "EN", bn: "বাং" };

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

function SwitcherLinks({ search, onNavigate }: { search: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const { locale, ui } = useLocaleContext();

  return (
    <div role="group" aria-label={ui.language.label} className="inline-flex items-center rounded-md border border-line bg-white p-0.5">
      <Languages aria-hidden="true" className="mx-1.5 size-4 text-muted" />
      {LOCALES.map((target) => {
        const active = target === locale;
        const href = `${switchLocalePath(pathname, target)}${search ? `?${search}` : ""}`;
        return (
          <Link
            key={target}
            href={href}
            hrefLang={target}
            lang={target}
            prefetch={false}
            aria-current={active ? "true" : undefined}
            aria-label={template(ui.language.switchTo, { language: ui.language[target] })}
            onClick={() => {
              rememberLocale(target);
              onNavigate?.();
            }}
            className={cn(
              "rounded-[4px] px-2.5 py-1.5 text-xs font-bold transition-colors",
              active ? "bg-navy text-white" : "text-charcoal hover:bg-paper",
            )}
          >
            {SHORT_LABEL[target]}
          </Link>
        );
      })}
    </div>
  );
}

function SwitcherWithSearch({ onNavigate }: { onNavigate?: () => void }) {
  const params = useSearchParams();
  return <SwitcherLinks search={params.toString()} onNavigate={onNavigate} />;
}

/** Switches to the equivalent page in the other language, preserving the query string. */
export function LanguageSwitcher({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Suspense fallback={<SwitcherLinks search="" onNavigate={onNavigate} />}>
      <SwitcherWithSearch onNavigate={onNavigate} />
    </Suspense>
  );
}
