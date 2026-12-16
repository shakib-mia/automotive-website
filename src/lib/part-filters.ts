import type { PartFilters, PartSortKey, PartCategory } from "@/types";
import { toLatinDigits } from "@/lib/format";

export const DEFAULT_PART_FILTERS: PartFilters = {
  q: "",
  category: "",
  brand: "",
  priceMin: "",
  priceMax: "",
  condition: "",
  sort: "newest",
};

const PART_SORT_KEYS: readonly PartSortKey[] = ["newest", "price-asc", "price-desc"];

interface ParamReader {
  get(name: string): string | null;
}

export function parsePartFilters(params: ParamReader): PartFilters {
  const read = (key: keyof PartFilters): string => params.get(key) ?? "";
  const sort = read("sort");
  return {
    q: read("q"),
    category: read("category") as PartCategory,
    brand: read("brand"),
    priceMin: read("priceMin"),
    priceMax: read("priceMax"),
    condition: read("condition"),
    sort: PART_SORT_KEYS.find((key) => key === sort) ?? "newest",
  };
}

export function partFiltersToQuery(filters: PartFilters): string {
  const params = new URLSearchParams();
  (Object.keys(DEFAULT_PART_FILTERS) as (keyof PartFilters)[]).forEach((key) => {
    const value = filters[key];
    if (value && value !== DEFAULT_PART_FILTERS[key]) params.set(key, value);
  });
  return params.toString();
}

function toNumber(value: string): number | null {
  const cleaned = toLatinDigits(value).replace(/[^\d.]/g, "");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function countActivePartFilters(filters: PartFilters): number {
  return (Object.keys(DEFAULT_PART_FILTERS) as (keyof PartFilters)[]).filter(
    (key) => key !== "sort" && filters[key].trim() !== "",
  ).length;
}