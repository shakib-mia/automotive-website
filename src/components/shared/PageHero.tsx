import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/shared/Container";
import type { Locale, UiData } from "@/types";

interface PageHeroProps {
  locale: Locale;
  ui: UiData;
  eyebrow: string;
  title: string;
  description?: string;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
  aos?: string;
  aosDelay?: number;
}

/** Dark editorial page header used by every inner page. */
export function PageHero({ locale, ui, eyebrow, title, description, crumbs, children, aos = "fade-up", aosDelay = 0 }: PageHeroProps) {
  return (
    <section className="on-dark border-b border-white/10 bg-navy text-white" data-aos={aos} data-aos-delay={aosDelay}>
      <Container className="py-12 sm:py-16 lg:py-20">
        <Breadcrumbs
          locale={locale}
          label={ui.breadcrumbs.label}
          homeLabel={ui.breadcrumbs.home}
          items={crumbs}
          dark
        />
        <p className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-racing">
          <span aria-hidden="true" className="h-px w-8 bg-racing" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl animate-rise text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{description}</p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
