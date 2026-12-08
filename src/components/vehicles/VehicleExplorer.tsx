"use client";

import { usePathname } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { EmptyState } from "@/components/shared/EmptyState";
import { buttonStyles } from "@/components/shared/Buttons";
import { VehicleFilters } from "@/components/vehicles/VehicleFilters";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { VehicleSearch } from "@/components/vehicles/VehicleSearch";
import { VehicleSort } from "@/components/vehicles/VehicleSort";
import { formatNumber } from "@/lib/format";
import { template } from "@/lib/locale";
import {
  DEFAULT_FILTERS,
  applyFilters,
  countActiveFilters,
  filtersToQuery,
  getFilterOptions,
} from "@/lib/vehicle-filters";
import { cn } from "@/lib/utils";
import type { SortKey, VehicleFilters as Filters, VehicleSummary, VehiclesData } from "@/types";

interface VehicleExplorerProps {
  vehicles: VehicleSummary[];
  copy: Pick<VehiclesData, "filters" | "sort" | "results" | "empty">;
  /** Filters parsed from the URL on the server, so the first paint already matches the query. */
  initialFilters: Filters;
}

export function VehicleExplorer({ vehicles, copy, initialFilters }: VehicleExplorerProps) {
  const { locale } = useLocaleContext();
  const pathname = usePathname();
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const options = useMemo(() => getFilterOptions(vehicles), [vehicles]);
  const results = useMemo(() => applyFilters(vehicles, filters), [vehicles, filters]);
  const activeCount = countActiveFilters(filters);

  /** Updates state and mirrors it into the URL so searches are shareable and survive language switches. */
  const commit = (next: Filters) => {
    setFilters(next);
    const query = filtersToQuery(next);
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  };
  const update = (patch: Partial<Filters>) => commit({ ...filters, ...patch });
  const clear = () => commit(DEFAULT_FILTERS);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  const countText = template(results.length === 1 ? copy.results.one : copy.results.other, {
    count: formatNumber(results.length, locale),
  });

  return (
    <div className="grid gap-8 lg:grid-cols-[18.5rem_1fr] lg:gap-12">
      {drawerOpen ? (
        <div aria-hidden="true" onClick={() => setDrawerOpen(false)} className="fixed inset-0 z-40 bg-navy/60 lg:hidden" />
      ) : null}

      <aside
        id="vehicle-filters"
        aria-label={copy.filters.title}
        className={cn(
          "bg-white lg:sticky lg:inset-y-auto lg:top-24 lg:z-auto lg:block lg:w-auto lg:max-w-none lg:self-start lg:shadow-none",
          drawerOpen ? "fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-sm flex-col shadow-xl" : "hidden",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 lg:border-b-0 lg:px-0 lg:pt-0">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-navy">
            <SlidersHorizontal aria-hidden="true" className="size-4" />
            {copy.filters.title}
            {activeCount > 0 ? (
              <span className="rounded-full bg-racing-dark px-2 py-0.5 text-xs font-bold text-white">
                {formatNumber(activeCount, locale)}
              </span>
            ) : null}
          </h2>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label={copy.filters.close}
            className="inline-flex size-10 items-center justify-center rounded-md hover:bg-paper lg:hidden"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5 lg:overflow-visible lg:px-0">
          <VehicleFilters
            locale={locale}
            filters={filters}
            options={options}
            copy={copy.filters}
            activeCount={activeCount}
            onChange={update}
            onClear={clear}
          />
        </div>
        <div className="border-t border-line p-5 lg:hidden">
          <button type="button" onClick={() => setDrawerOpen(false)} className={buttonStyles("primary", "w-full")}>
            {template(copy.filters.showResults, { count: formatNumber(results.length, locale) })}
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <VehicleSearch
          value={filters.q}
          onChange={(q) => update({ q })}
          label={copy.filters.searchLabel}
          placeholder={copy.filters.searchPlaceholder}
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <p role="status" aria-live="polite" className="text-sm font-semibold text-navy">
            {countText}
            {activeCount > 0 ? (
              <span className="ml-2 font-normal text-muted">
                · {template(copy.results.activeFilters, { count: formatNumber(activeCount, locale) })}
              </span>
            ) : null}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="vehicle-filters"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-semibold text-navy hover:bg-paper lg:hidden"
            >
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              {copy.filters.open}
              {activeCount > 0 ? (
                <span className="rounded-full bg-racing-dark px-2 py-0.5 text-xs font-bold text-white">
                  {formatNumber(activeCount, locale)}
                </span>
              ) : null}
            </button>
            <VehicleSort
              value={filters.sort}
              onChange={(sort: SortKey) => update({ sort })}
              label={copy.filters.sortLabel}
              options={{
                newest: copy.sort.newest,
                "price-asc": copy.sort.priceAsc,
                "price-desc": copy.sort.priceDesc,
              }}
            />
          </div>
        </div>

        <div className="mt-8">
          {results.length > 0 ? (
            <VehicleGrid vehicles={results} className="xl:grid-cols-3" priorityCount={3} />
          ) : (
            <EmptyState
              title={copy.empty.title}
              description={copy.empty.description}
              action={
                <button type="button" onClick={clear} className={buttonStyles("primary")}>
                  {copy.empty.action}
                </button>
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
