import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { CtaBand } from "@/components/shared/CtaBand";
import { Icon } from "@/components/shared/Icon";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { SafeImage } from "@/components/shared/SafeImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getDictionary } from "@/lib/data";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { about, navigation } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/about",
    title: navigation.main.find((link) => link.href === "/about")?.label ?? about.hero.eyebrow,
    description: about.hero.description,
    image: about.hero.image.src,
    imageAlt: about.hero.image.alt,
  });
}

export default async function AboutPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { about, ui } = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        ui={ui}
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        description={about.hero.description}
        crumbs={[{ label: about.hero.eyebrow }]}
      />

      <section className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{about.intro.title}</h2>
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal/90">
              {about.intro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Notice tone="warning" className="mt-8">
              {about.intro.placeholderNote}
            </Notice>
          </div>
        </Container>
      </section>

      <Container>
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-steel sm:aspect-[21/9]">
          <SafeImage src={about.hero.image.src} alt={about.hero.image.alt} sizes="(min-width: 1280px) 1200px, 100vw" priority />
        </div>
      </Container>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow={about.philosophy.eyebrow} title={about.philosophy.title} description={about.philosophy.text} />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-steel">
            <SafeImage src={about.philosophy.image.src} alt={about.philosophy.image.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </Container>
      </section>

      <section className="on-dark bg-navy text-white">
        <Container className="grid gap-px bg-white/15 md:grid-cols-2 md:px-0">
          {[about.mission, about.vision].map((block) => (
            <div key={block.title} className="bg-navy px-5 py-14 sm:px-8 lg:px-10">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-racing">{block.title}</h2>
              <p className="mt-5 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">{block.text}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading title={about.values.title} />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {about.values.items.map((item) => (
              <li key={item.title} className="bg-white p-8">
                <Icon name={item.icon} className="size-7 text-navy" />
                <h3 className="mt-6 text-lg font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-paper py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <figure>
            <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-steel">
              <SafeImage src={about.editorial.image.src} alt={about.editorial.image.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{about.editorial.caption}</figcaption>
          </figure>
          <div>
            <SectionHeading title={about.why.title} />
            <ul className="mt-8 space-y-4">
              {about.why.items.map((item) => (
                <li key={item} className="flex items-start gap-3 border-t border-line pt-4 text-lg text-charcoal">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-racing-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand locale={locale} cta={about.cta} />
    </>
  );
}
