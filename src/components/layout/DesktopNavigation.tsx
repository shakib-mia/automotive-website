"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { localePath } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types";

export function isActivePath(pathname: string, target: string, isHome: boolean): boolean {
  return isHome ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
}

export function DesktopNavigation({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
  const { locale, ui } = useLocaleContext();

  return (
    <nav aria-label={ui.menu.label} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {links.map((link) => {
          const target = localePath(locale, link.href);
          const active = isActivePath(pathname, target, link.href === "/");
          return (
            <li key={link.href}>
              <Link
                href={target}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative block px-3.5 py-2 text-sm font-semibold transition-colors",
                  active ? "text-navy" : "text-charcoal/75 hover:text-navy",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3.5 -bottom-0.5 h-0.5 bg-racing transition-transform duration-200 origin-left",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
