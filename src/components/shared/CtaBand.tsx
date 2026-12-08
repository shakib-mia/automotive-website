import { Container } from "@/components/shared/Container";
import { PrimaryButton, SecondaryButton } from "@/components/shared/Buttons";
import type { CtaBlock, Locale } from "@/types";

export function CtaBand({ locale, cta }: { locale: Locale; cta: CtaBlock }) {
  return (
    <section className="on-dark bg-steel text-white">
      <Container className="flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{cta.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-white/75 sm:text-lg">{cta.description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <PrimaryButton locale={locale} href={cta.primary.href} arrow>
            {cta.primary.label}
          </PrimaryButton>
          {cta.secondary ? (
            <SecondaryButton locale={locale} href={cta.secondary.href} onDark>
              {cta.secondary.label}
            </SecondaryButton>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
