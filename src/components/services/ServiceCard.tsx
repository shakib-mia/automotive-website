import { Check } from "lucide-react";
import { Icon } from "@/components/shared/Icon";
import { formatNumber } from "@/lib/format";
import type { Locale, ServiceItem } from "@/types";

export function ServiceCard({ service, index, locale, showPoints = true }: { service: ServiceItem; index: number; locale: Locale; showPoints?: boolean }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-white p-7 transition-shadow duration-300 hover:shadow-soft">
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-md bg-navy text-white">
          <Icon name={service.icon} className="size-6" />
        </span>
        <span aria-hidden="true" className="text-sm font-bold tabular-nums text-muted">
          {formatNumber(index + 1, locale).padStart(2, locale === "en" ? "0" : "০")}
        </span>
      </div>
      <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">{service.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
      {showPoints ? (
        <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-charcoal">
          {service.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-racing-dark" />
              {point}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
