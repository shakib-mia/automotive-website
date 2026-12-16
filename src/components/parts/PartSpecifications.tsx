"use client";

import { useLocaleContext } from "@/components/shared/LocaleProvider";
import type { PartDetail } from "@/types";

interface PartSpecificationsProps {
  detail: PartDetail;
  copy: {
    overview: string;
    specifications: string;
  };
}

export function PartSpecifications({ detail, copy }: PartSpecificationsProps) {
  const { locale } = useLocaleContext();

  return (
    <div className="space-y-10">
      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="text-2xl font-bold tracking-tight text-navy">
          {copy.overview}
        </h2>
        <p className="mt-3 text-charcoal/80">{detail.description}</p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2" aria-label={copy.overview}>
          {detail.facts.map((fact, idx) => (
            <div key={idx} className="rounded-lg border border-line bg-paper/50 p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">{fact.label}</dt>
              <dd className="mt-1 text-charcoal">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {detail.specs.length > 0 && (
        <section aria-labelledby="specs-heading">
          <h2 id="specs-heading" className="text-2xl font-bold tracking-tight text-navy">
            {copy.specifications}
          </h2>
          <dl className="mt-4 divide-y divide-line" aria-label={copy.specifications}>
            {detail.specs.map((spec, idx) => (
              <div key={idx} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-sm font-medium text-charcoal">{spec.label}</dt>
                <dd className="text-sm text-charcoal/70 text-right sm:text-left">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-labelledby="shop-heading">
        <h2 id="shop-heading" className="text-2xl font-bold tracking-tight text-navy">Shop Information</h2>
        <div className="mt-4 space-y-4">
          <div className="rounded-lg border border-line bg-paper/50 p-5">
            <h3 className="text-lg font-bold text-navy">{detail.shop.name}</h3>
            <div className="mt-3 space-y-2 text-sm text-charcoal/80">
              <p className="flex items-center gap-2">
                <span className="font-medium w-24 text-muted shrink-0">Location:</span>
                <span>{detail.shop.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium w-24 text-muted shrink-0">Address:</span>
                <span>{detail.shop.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium w-24 text-muted shrink-0">Phone:</span>
                <a href={`tel:${detail.shop.phone}`} className="text-racing hover:underline">{detail.shop.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium w-24 text-muted shrink-0">Email:</span>
                <a href={`mailto:${detail.shop.email}`} className="text-racing hover:underline">{detail.shop.email}</a>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium w-24 text-muted shrink-0">Hours:</span>
                <span>{detail.shop.hours}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-medium w-24 text-muted shrink-0">Rating:</span>
                <span className="flex items-center gap-1">
                  <span className="text-amber-500">★</span>
                  <span>{detail.shop.rating.toFixed(1)}</span>
                  {detail.shop.verified && (
                    <span className="ml-2 rounded-full bg-emerald/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Verified
                    </span>
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}