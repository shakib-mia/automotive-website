"use client";

import Link from "next/link";
import { ArrowUpRight, Box, Shield, Truck, MapPin } from "lucide-react";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { SafeImage } from "@/components/shared/SafeImage";
import { localePath } from "@/lib/locale";
import type { PartSummary } from "@/types";

export function PartCard({ part, priority }: { part: PartSummary; priority?: boolean }) {
  const { locale, ui } = useLocaleContext();

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow duration-300 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-steel">
        <SafeImage
          src={part.image}
          alt={part.imageAlt}
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 95vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {part.featured ? (
            <span className="rounded-[4px] bg-racing-dark px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {ui.common.featured}
            </span>
          ) : null}
          {part.sample ? (
            <span className="rounded-[4px] bg-navy/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              {ui.common.sample}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-muted">
          <span className="flex items-center gap-1">
            <Box aria-hidden="true" className="size-3 text-muted" />
            {part.categoryLabel}
          </span>
          <span className="font-semibold normal-case tracking-normal text-charcoal">{part.conditionLabel}</span>
        </p>
        <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-navy">
          <Link
            href={localePath(locale, `/parts/${part.slug}`)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-[-3px]"
          >
            {part.title}
          </Link>
        </h3>

        <p className="mt-1 text-sm text-charcoal/70 line-clamp-1">{part.brand} · {part.model}</p>

        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-charcoal/80">
          <li className="flex items-center gap-2">
            <Shield aria-hidden="true" className="size-4 shrink-0 text-muted" />
            <span>{part.warrantyLabel}</span>
          </li>
          <li className="flex items-center gap-2">
            <Truck aria-hidden="true" className="size-4 shrink-0 text-muted" />
            <span>{part.stockLabel}</span>
          </li>
        </ul>

        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{part.shopName}</span>
          <span className="hidden sm:inline">·</span>
          <span className="truncate">{part.shopLocation}</span>
        </p>

        <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
          <p className="text-xl font-extrabold tracking-tight text-navy">{part.priceLabel}</p>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-racing-dark">
            {ui.cta.viewDetails}
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </article>
  );
}