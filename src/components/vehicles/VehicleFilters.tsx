import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { formatYear } from "@/lib/format";
import type { FilterOption, FilterOptions, Locale, VehicleFilters as Filters, VehiclesData } from "@/types";

interface VehicleFiltersProps {
  locale: Locale;
  filters: Filters;
  options: FilterOptions;
  copy: VehiclesData["filters"];
  activeCount: number;
  onChange: (patch: Partial<Filters>) => void;
  onClear: () => void;
}

const FIELD =
  "h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

function Select({
  id,
  value,
  onChange,
  anyLabel,
  options,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  anyLabel: string;
  options: FilterOption[];
}) {
  return (
    <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={FIELD}>
      <option value="">{anyLabel}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function VehicleFilters({ locale, filters, options, copy, activeCount, onChange, onClear }: VehicleFiltersProps) {
  const yearOptions: FilterOption[] = options.years.map((year) => ({
    value: String(year),
    label: formatYear(year, locale),
  }));

  return (
    <div className="space-y-6">
      <Field id="filter-brand" label={copy.brand}>
        <Select
          id="filter-brand"
          value={filters.brand}
          onChange={(brand) => onChange({ brand })}
          anyLabel={copy.any}
          options={options.brands}
        />
      </Field>

      <fieldset>
        <legend className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-muted">{copy.price}</legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="filter-price-min" className="sr-only">
              {copy.priceMin}
            </label>
            <input
              id="filter-price-min"
              inputMode="numeric"
              value={filters.priceMin}
              onChange={(event) => onChange({ priceMin: event.target.value })}
              placeholder={copy.priceMin}
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="filter-price-max" className="sr-only">
              {copy.priceMax}
            </label>
            <input
              id="filter-price-max"
              inputMode="numeric"
              value={filters.priceMax}
              onChange={(event) => onChange({ priceMax: event.target.value })}
              placeholder={copy.priceMax}
              className={FIELD}
            />
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-muted">{copy.year}</legend>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="filter-year-from" className="sr-only">
              {copy.yearFrom}
            </label>
            <select
              id="filter-year-from"
              value={filters.yearFrom}
              onChange={(event) => onChange({ yearFrom: event.target.value })}
              className={FIELD}
            >
              <option value="">{copy.yearFrom}</option>
              {yearOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-year-to" className="sr-only">
              {copy.yearTo}
            </label>
            <select
              id="filter-year-to"
              value={filters.yearTo}
              onChange={(event) => onChange({ yearTo: event.target.value })}
              className={FIELD}
            >
              <option value="">{copy.yearTo}</option>
              {yearOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <Field id="filter-fuel" label={copy.fuelType}>
        <Select
          id="filter-fuel"
          value={filters.fuel}
          onChange={(fuel) => onChange({ fuel })}
          anyLabel={copy.any}
          options={options.fuels}
        />
      </Field>

      <Field id="filter-transmission" label={copy.transmission}>
        <Select
          id="filter-transmission"
          value={filters.transmission}
          onChange={(transmission) => onChange({ transmission })}
          anyLabel={copy.any}
          options={options.transmissions}
        />
      </Field>

      <Field id="filter-condition" label={copy.condition}>
        <Select
          id="filter-condition"
          value={filters.condition}
          onChange={(condition) => onChange({ condition })}
          anyLabel={copy.any}
          options={options.conditions}
        />
      </Field>

      <button
        type="button"
        onClick={onClear}
        disabled={activeCount === 0}
        className="inline-flex items-center gap-2 text-sm font-semibold text-racing-dark underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        {copy.clear}
      </button>
    </div>
  );
}
