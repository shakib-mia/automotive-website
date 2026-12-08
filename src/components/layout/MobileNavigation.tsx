"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { isActivePath } from "@/components/layout/DesktopNavigation";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { buttonStyles } from "@/components/shared/Buttons";
import { localePath } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types";

export function MobileNavigation({ links, cta }: { links: NavLink[]; cta: NavLink }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { locale, ui } = useLocaleContext();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? ui.menu.close : ui.menu.open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-11 items-center justify-center rounded-md border border-line text-navy hover:bg-paper"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white shadow-soft"
      >
        <nav aria-label={ui.menu.label} className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
          <ul className="divide-y divide-line">
            {links.map((link) => {
              const target = localePath(locale, link.href);
              const active = isActivePath(pathname, target, link.href === "/");
              return (
                <li key={link.href}>
                  <Link
                    href={target}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-base font-semibold",
                      active ? "text-racing-dark" : "text-navy",
                    )}
                  >
                    {link.label}
                    {active ? <span aria-hidden="true" className="size-1.5 rounded-full bg-racing" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
            <LanguageSwitcher onNavigate={close} />
            <Link href={localePath(locale, cta.href)} onClick={close} className={buttonStyles("primary", "px-5 py-3")}>
              {cta.label}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
