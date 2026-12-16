import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import { localePath } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  locale: Locale;
  label: string;
  homeLabel: string;
  items: Crumb[];
  dark?: boolean;
  aos?: string;
  aosDelay?: number;
}

export function Breadcrumbs({ locale, label, homeLabel, items, dark, aos = "fade-up", aosDelay = 0 }: BreadcrumbsProps) {
  const all: Crumb[] = [{ label: homeLabel, href: "/" }, ...items];
  return (
    <nav aria-label={label} className={cn("text-sm", dark ? "text-white/70" : "text-muted")} data-aos={aos} data-aos-delay={aosDelay}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((item, index) => {
          const last = index === all.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              <li>
                {item.href && !last ? (
                  <Link href={localePath(locale, item.href)} className="hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className={dark ? "text-white" : "text-navy"}>
                    {item.label}
                  </span>
                )}
              </li>
              {!last ? <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" /> : null}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
