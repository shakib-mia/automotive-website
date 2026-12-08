import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { getContactDetails } from "@/lib/contact";
import { getDictionary, siteConfig } from "@/lib/data";
import { localePath } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

function FooterTitle({ children }: { children: string }) {
  return <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">{children}</h2>;
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const { site, navigation } = getDictionary(locale);
  const contact = getContactDetails(locale);
  const social = siteConfig.social.filter((item) => item.url.trim().length > 0);
  const placeholderClass = (configured: boolean) => cn(!configured && "italic text-white/55");

  return (
    <footer className="on-dark bg-navy text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <p className="text-xl font-extrabold tracking-tight">{site.name}</p>
          <p className="mt-1 text-sm text-racing">{site.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{site.footer.blurb}</p>
        </div>

        <div>
          <FooterTitle>{site.footer.navigateTitle}</FooterTitle>
          <ul className="mt-5 space-y-3 text-sm">
            {navigation.footer.map((link) => (
              <li key={link.href}>
                <Link href={localePath(locale, link.href)} className="text-white/80 hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterTitle>{site.footer.contactTitle}</FooterTitle>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li className={placeholderClass(contact.phone.configured)}>
              {contact.phone.href ? (
                <a href={contact.phone.href} className="hover:underline">
                  {contact.phone.text}
                </a>
              ) : (
                contact.phone.text
              )}
            </li>
            <li className={placeholderClass(contact.email.configured)}>
              {contact.email.href ? (
                <a href={contact.email.href} className="hover:underline">
                  {contact.email.text}
                </a>
              ) : (
                contact.email.text
              )}
            </li>
            <li className={placeholderClass(contact.address.configured)}>
              {contact.address.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
          </ul>
          {social.length > 0 ? (
            <div className="mt-6">
              <FooterTitle>{site.footer.followTitle}</FooterTitle>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {social.map((item) => (
                  <li key={item.platform}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-white hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div>
          <FooterTitle>{site.footer.legalTitle}</FooterTitle>
          <ul className="mt-5 space-y-3 text-sm">
            {navigation.legal.map((link) => (
              <li key={link.href}>
                <Link href={localePath(locale, link.href)} className="text-white/80 hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name}. {site.footer.rights}
          </p>
          <p>{site.footer.sampleNotice}</p>
        </Container>
      </div>
    </footer>
  );
}
