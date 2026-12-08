import { Container } from "@/components/shared/Container";
import { PageHero } from "@/components/shared/PageHero";
import { Notice } from "@/components/shared/Notice";
import type { LegalDocument as LegalDocumentData, Locale, UiData } from "@/types";

interface LegalDocumentProps {
  locale: Locale;
  ui: UiData;
  doc: LegalDocumentData;
  draftBadge: string;
}

export function LegalDocument({ locale, ui, doc, draftBadge }: LegalDocumentProps) {
  return (
    <>
      <PageHero
        locale={locale}
        ui={ui}
        eyebrow={ui.common.draftTag}
        title={doc.title}
        description={doc.description}
        crumbs={[{ label: doc.title }]}
      />
      <Container className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="inline-block rounded-[4px] bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
            {draftBadge}
          </p>
          <Notice tone="warning" className="mt-5">
            {doc.draftNotice}
          </Notice>
          <p className="mt-6 text-sm text-muted">{doc.updatedNote}</p>
          <div className="mt-10 space-y-10">
            {doc.sections.map((section) => (
              <section key={section.heading} className="border-t border-line pt-8">
                <h2 className="text-xl font-extrabold tracking-tight text-navy">{section.heading}</h2>
                <div className="mt-4 space-y-4 leading-relaxed text-charcoal/90">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
