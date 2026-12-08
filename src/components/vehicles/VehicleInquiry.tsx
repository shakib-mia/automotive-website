import Link from "next/link";
import { Phone } from "lucide-react";
import { PrimaryButton } from "@/components/shared/Buttons";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { getContactDetails } from "@/lib/contact";
import { localePath } from "@/lib/locale";
import type { Locale, UiData, VehiclesData } from "@/types";

interface VehicleInquiryProps {
  locale: Locale;
  slug: string;
  priceLabel: string;
  whatsappMessage: string;
  copy: VehiclesData["detail"];
  ui: UiData;
  whatsappPlaceholder: string;
}

export function VehicleInquiry({ locale, slug, priceLabel, whatsappMessage, copy, ui, whatsappPlaceholder }: VehicleInquiryProps) {
  const contact = getContactDetails(locale);

  return (
    <aside className="rounded-lg border border-line bg-white p-6 shadow-soft lg:sticky lg:top-24">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{copy.labels.price}</p>
      <p className="mt-1 text-3xl font-extrabold tracking-tight text-navy">{priceLabel}</p>
      <hr className="my-5 border-line" />
      <h2 className="text-lg font-extrabold text-navy">{copy.inquiry.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{copy.inquiry.description}</p>

      <div className="mt-5 space-y-3">
        <PrimaryButton locale={locale} href={`/contact?vehicle=${encodeURIComponent(slug)}`} className="w-full" arrow>
          {copy.inquiry.button}
        </PrimaryButton>
        <WhatsAppButton
          number={contact.whatsappNumber}
          message={whatsappMessage}
          label={copy.inquiry.whatsapp}
          notConfiguredLabel={whatsappPlaceholder}
          className="w-full"
        />
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-line pt-5 text-sm">
        <Phone aria-hidden="true" className="size-4 shrink-0 text-muted" />
        <span className="text-muted">{copy.inquiry.phone}:</span>
        {contact.phone.href ? (
          <a href={contact.phone.href} className="font-semibold text-navy hover:underline">
            {contact.phone.text}
          </a>
        ) : (
          <span className="italic text-muted">{contact.phone.text}</span>
        )}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        <Link href={localePath(locale, "/contact")} className="underline underline-offset-2 hover:text-navy">
          {ui.cta.contactUs}
        </Link>
      </p>
    </aside>
  );
}
