import { Check } from "lucide-react";
import type { VehicleDetail, VehiclesData } from "@/types";

export function VehicleSpecifications({ detail, copy }: { detail: VehicleDetail; copy: VehiclesData["detail"] }) {
  return (
    <div className="space-y-12">
      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="text-2xl font-extrabold tracking-tight">
          {copy.overview}
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/85">{detail.description}</p>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
          {detail.facts.map((fact) => (
            <div key={fact.key} className="bg-white p-4">
              <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{fact.label}</dt>
              <dd className="mt-1.5 text-base font-bold text-navy">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {detail.specs.length > 0 ? (
        <section aria-labelledby="specs-heading">
          <h2 id="specs-heading" className="text-2xl font-extrabold tracking-tight">
            {copy.specifications}
          </h2>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {detail.specs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-2 gap-4 py-3.5 text-sm sm:text-base">
                <dt className="text-muted">{spec.label}</dt>
                <dd className="font-semibold text-navy">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {detail.features.length > 0 ? (
        <section aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-2xl font-extrabold tracking-tight">
            {copy.features}
          </h2>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {detail.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-charcoal">
                <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-racing-dark" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
