import type {
  FilterOption,
  FilterOptions,
  SortKey,
  VehicleFilters,
  VehicleSummary,
} from "@/types";
import { toLatinDigits } from "@/lib/format";

export const DEFAULT_FILTERS: VehicleFilters = {
  q: "",
  brand: "",
  priceMin: "",
  priceMax: "",
  yearFrom: "",
  yearTo: "",
  fuel: "",
  transmission: "",
  condition: "",
  sort: "newest",
};

const SORT_KEYS: readonly SortKey[] = ["newest", "price-asc", "price-desc"];

interface ParamReader {
  get(name: string): string | null;
}

export function parseFilters(params: ParamReader): VehicleFilters {
  const read = (key: keyof VehicleFilters): string => params.get(key) ?? "";
  const sort = read("sort");
  return {
    q: read("q"),
    brand: read("brand"),
    priceMin: read("priceMin"),
    priceMax: read("priceMax"),
    yearFrom: read("yearFrom"),
    yearTo: read("yearTo"),
    fuel: read("fuel"),
    transmission: read("transmission"),
    condition: read("condition"),
    sort: SORT_KEYS.find((key) => key === sort) ?? "newest",
  };
}

export function filtersToQuery(filters: VehicleFilters): string {
  const params = new URLSearchParams();
  (Object.keys(DEFAULT_FILTERS) as (keyof VehicleFilters)[]).forEach((key) => {
    const value = filters[key];
    if (value && value !== DEFAULT_FILTERS[key]) params.set(key, value);
  });
  return params.toString();
}

function toNumber(value: string): number | null {
  const cleaned = toLatinDigits(value).replace(/[^\d.]/g, "");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function countActiveFilters(filters: VehicleFilters): number {
  return (Object.keys(DEFAULT_FILTERS) as (keyof VehicleFilters)[]).filter(
    (key) => key !== "sort" && filters[key].trim() !== "",
  ).length;
}

export function applyFilters(vehicles: VehicleSummary[], filters: VehicleFilters): VehicleSummary[] {
  const query = filters.q.trim().toLowerCase();
  const priceMin = toNumber(filters.priceMin);
  const priceMax = toNumber(filters.priceMax);
  const yearFrom = toNumber(filters.yearFrom);
  const yearTo = toNumber(filters.yearTo);

  const result = vehicles.filter((vehicle) => {
    if (query && !query.split(/\s+/).every((term) => vehicle.searchText.includes(term))) return false;
    if (filters.brand && vehicle.brand !== filters.brand) return false;
    if (priceMin !== null && vehicle.price < priceMin) return false;
    if (priceMax !== null && vehicle.price > priceMax) return false;
    if (yearFrom !== null && vehicle.manufacturingYear < yearFrom) return false;
    if (yearTo !== null && vehicle.manufacturingYear > yearTo) return false;
    if (filters.fuel && vehicle.fuelType !== filters.fuel) return false;
    if (filters.transmission && vehicle.transmission !== filters.transmission) return false;
    if (filters.condition && vehicle.condition !== filters.condition) return false;
    return true;
  });

  return result.sort((a, b) => {
    switch (filters.sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      default:
        return b.createdAt.localeCompare(a.createdAt);
    }
  });
}

function uniqueOptions(
  vehicles: VehicleSummary[],
  pick: (vehicle: VehicleSummary) => FilterOption,
): FilterOption[] {
  const map = new Map<string, FilterOption>();
  vehicles.forEach((vehicle) => {
    const option = pick(vehicle);
    if (!map.has(option.value)) map.set(option.value, option);
  });
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label));
}

/** Builds filter choices from the data so new JSON entries appear automatically. */
export function getFilterOptions(vehicles: VehicleSummary[]): FilterOptions {
  return {
    brands: uniqueOptions(vehicles, (v) => ({ value: v.brand, label: v.brandLabel })),
    years: [...new Set(vehicles.map((v) => v.manufacturingYear))].sort((a, b) => b - a),
    fuels: uniqueOptions(vehicles, (v) => ({ value: v.fuelType, label: v.fuelLabel })),
    transmissions: uniqueOptions(vehicles, (v) => ({ value: v.transmission, label: v.transmissionLabel })),
    conditions: uniqueOptions(vehicles, (v) => ({ value: v.condition, label: v.conditionLabel })),
  };
}
