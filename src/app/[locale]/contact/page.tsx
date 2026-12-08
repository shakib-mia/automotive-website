import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { Container } from "@/components/shared/Container";
import { Notice } from "@/components/shared/Notice";
import { PageHero } from "@/components/shared/PageHero";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { getContactDetails } from "@/lib/contact";
import { getDictionary, getVehicleDetail, siteConfig } from "@/lib/data";
import { template } from "@/lib/locale";
import { resolveLocale } from "@/lib/params";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ vehicle?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { contact } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/contact",
    title: contact.hero.eyebrow,
    description: contact.hero.description,
  });
}

export default async function ContactPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const query = await searchParams;
  const { contact, ui } = getDictionary(locale);
  const details = getContactDetails(locale);

  const vehicleSlug = Array.isArray(query.vehicle) ? query.vehicle[0] : query.vehicle;
  const vehicle = vehicleSlug ? getVehicleDetail(vehicleSlug, locale) : undefined;
  const vehicleName = vehicle ? `${vehicle.summary.title} (${vehicle.summary.yearLabel})` : undefined;
  const initialSubject = vehicleName
    ? template(contact.form.vehicleSubject, { vehicle: vehicleName })
    : contact.form.defaultSubject;

  return (
    <>
      <PageHero
        locale={locale}
        ui={ui}
        eyebrow={contact.hero.eyebrow}
        title={contact.hero.title}
        description={contact.hero.description}
        crumbs={[{ label: contact.hero.eyebrow }]}
      />

      <Container className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="text-2xl font-extrabold tracking-tight">
            {contact.form.title}
          </h2>
          <p className="mt-3 max-w-xl text-muted">{contact.form.description}</p>
          <div className="mt-8">
            <ContactForm
              key={initialSubject}
              copy={contact.form}
              whatsappNumber={siteConfig.contact.whatsappNumber}
              initialSubject={initialSubject}
              vehicleName={vehicleName}
            />
          </div>
        </section>

        <div className="space-y-12">
          <ContactInfo locale={locale} copy={contact.info} ui={ui} />

          <section className="rounded-lg border border-line bg-paper p-6">
            <h2 className="text-lg font-extrabold">{contact.whatsapp.title}</h2>
            <p className="mt-2 text-sm text-muted">{contact.whatsapp.description}</p>
            <WhatsAppButton
              className="mt-5"
              number={details.whatsappNumber}
              message={contact.whatsapp.message}
              label={contact.whatsapp.button}
              notConfiguredLabel={ui.common.configNotice}
            />
          </section>

          <section aria-labelledby="map-heading">
            <h2 id="map-heading" className="text-lg font-extrabold">
              {contact.map.title}
            </h2>
            {details.address.configured && siteConfig.contact.mapEmbedUrl ? (
              <iframe
                title={contact.map.title}
                src={siteConfig.contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mt-4 aspect-[4/3] w-full rounded-lg border border-line"
              />
            ) : (
              <Notice className="mt-4">{contact.map.unavailable}</Notice>
            )}
          </section>
        </div>
      </Container>
    </>
  );
}
