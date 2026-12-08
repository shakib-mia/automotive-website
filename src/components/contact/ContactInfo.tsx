import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Notice } from "@/components/shared/Notice";
import { getContactDetails } from "@/lib/contact";
import { cn } from "@/lib/utils";
import type { ContactData, Locale, UiData } from "@/types";

function Row({
  icon,
  label,
  configured,
  tag,
  children,
}: {
  icon: ReactNode;
  label: string;
  configured: boolean;
  tag: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4 py-5">
      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-md bg-paper text-navy">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted">
          {label}
          {!configured ? (
            <span className="rounded-[4px] bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-900">
              {tag}
            </span>
          ) : null}
        </dt>
        <dd className={cn("mt-1 text-base", configured ? "font-semibold text-navy" : "italic text-muted")}>{children}</dd>
      </div>
    </div>
  );
}

export function ContactInfo({ locale, copy, ui }: { locale: Locale; copy: ContactData["info"]; ui: UiData }) {
  const contact = getContactDetails(locale);
  const tag = ui.common.placeholderTag;

  return (
    <div>
      <h2 className="text-2xl font-extrabold tracking-tight">{copy.title}</h2>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        <Row icon={<Phone className="size-5" />} label={copy.phone} configured={contact.phone.configured} tag={tag}>
          {contact.phone.href ? (
            <a href={contact.phone.href} className="hover:underline">
              {contact.phone.text}
            </a>
          ) : (
            contact.phone.text
          )}
        </Row>
        <Row icon={<Mail className="size-5" />} label={copy.email} configured={contact.email.configured} tag={tag}>
          {contact.email.href ? (
            <a href={contact.email.href} className="break-all hover:underline">
              {contact.email.text}
            </a>
          ) : (
            contact.email.text
          )}
        </Row>
        <Row icon={<MapPin className="size-5" />} label={copy.address} configured={contact.address.configured} tag={tag}>
          {contact.address.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </Row>
        <Row icon={<Clock className="size-5" />} label={copy.hours} configured={contact.hours.configured} tag={tag}>
          {contact.hours.rows.map((row) => (
            <span key={`${row.days}-${row.time}`} className="block">
              {row.days}
              {row.time ? ` — ${row.time}` : ""}
            </span>
          ))}
        </Row>
      </dl>
      {!(contact.phone.configured && contact.email.configured && contact.address.configured) ? (
        <Notice className="mt-5">{copy.notice}</Notice>
      ) : null}
    </div>
  );
}
