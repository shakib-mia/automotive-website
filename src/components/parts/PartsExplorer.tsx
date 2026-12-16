"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { Search, Filter, X, ChevronDown, SlidersHorizontal, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { PartCard } from "./PartCard";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import type { PartSummary, PartFilters, PartSortKey, PartCategory } from "@/types";

interface PartsExplorerProps {
  parts: PartSummary[];
  copy: {
    filters: {
      title: string;
      open: string;
      close: string;
      searchLabel: string;
      searchPlaceholder: string;
      category: string;
      brand: string;
      price: string;
      priceMin: string;
      priceMax: string;
      condition: string;
      any: string;
      clear: string;
      showResults: string;
      sortLabel: string;
    };
    sort: { newest: string; priceAsc: string; priceDesc: string };
    results: { one: string; other: string; activeFilters: string };
    empty: { title: string; description: string; action: string };
    enums: {
      category: Record<PartCategory, string>;
      condition: Record<"new" | "used" | "reconditioned", string>;
    };
  };
  initialFilters: PartFilters;
}

export function PartsExplorer({ parts, copy, initialFilters }: PartsExplorerProps) {
  const { locale, ui } = useLocaleContext();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<PartFilters>(initialFilters);
  const [showFilters, setShowFilters] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState(initialFilters.q);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.q);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters.q]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.category) params.set("category", filters.category);
    if (filters.brand) params.set("brand", filters.brand);
    if (filters.priceMin) params.set("priceMin", filters.priceMin);
    if (filters.priceMax) params.set("priceMax", filters.priceMax);
    if (filters.condition) params.set("condition", filters.condition);
    if (filters.sort !== "newest") params.set("sort", filters.sort);

    const newUrl = `/${locale}/parts${params.toString() ? `?${params.toString()}` : ""}`;
    router.replace(newUrl, { scroll: false });
  }, [filters, locale, router]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.q) count++;
    if (filters.category) count++;
    if (filters.brand) count++;
    if (filters.priceMin || filters.priceMax) count++;
    if (filters.condition) count++;
    return count;
  }, [filters]);

  const filteredParts = useMemo(() => {
    return parts.filter((part) => {
      if (debouncedSearch && !part.searchText.includes(debouncedSearch.toLowerCase())) return false;
      if (filters.category && part.category !== filters.category) return false;
      if (filters.brand && part.brand !== filters.brand) return false;
      if (filters.priceMin && part.price < Number(filters.priceMin)) return false;
      if (filters.priceMax && part.price > Number(filters.priceMax)) return false;
      if (filters.condition && part.condition !== filters.condition) return false;
      return true;
    });
  }, [parts, debouncedSearch, filters]);

  const sortedParts = useMemo(() => {
    const sorted = [...filteredParts];
    switch (filters.sort) {
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price);
      case "newest":
      default:
        return sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
  }, [filteredParts, filters.sort]);

  const categories = useMemo(() => {
    const cats = new Map<PartCategory, { label: string; count: number }>();
    parts.forEach((p) => {
      const existing = cats.get(p.category);
      if (existing) existing.count++;
      else cats.set(p.category, { label: p.categoryLabel, count: 1 });
    });
    return [...cats.entries()].map(([value, data]) => ({ value, ...data }));
  }, [parts]);

  const brands = useMemo(() => {
    const br = new Map<string, number>();
    parts.forEach((p) => {
      br.set(p.brand, (br.get(p.brand) || 0) + 1);
    });
    return [...br.entries()].map(([value, count]) => ({ value, count }));
  }, [parts]);

  const conditions = useMemo(() => {
    const cond = new Map<"new" | "used" | "reconditioned", number>();
    parts.forEach((p) => {
      cond.set(p.condition, (cond.get(p.condition) || 0) + 1);
    });
    return [...cond.entries()].map(([value, count]) => ({ value, count }));
  }, [parts]);

  const handleClearFilters = () => {
    setFilters({
      q: "",
      category: "",
      brand: "",
      priceMin: "",
      priceMax: "",
      condition: "",
      sort: "newest",
    });
  };

  const resultsText = sortedParts.length === 1 ? copy.results.one : copy.results.other;
  const activeFiltersText = activeFilterCount > 0 ? copy.results.activeFilters : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-charcoal">
            {resultsText.replace("{count}", String(sortedParts.length))}
            {activeFiltersText && ` · ${activeFiltersText.replace("{count}", String(activeFilterCount))}`}
          </p>
          {activeFilterCount > 0 && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-racing hover:underline"
            >
              <X className="size-3.5" aria-hidden="true" />
              {copy.filters.clear}
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="sort" className="text-sm font-medium text-charcoal">
            {copy.filters.sortLabel}
          </label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as PartSortKey }))}
            className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-charcoal focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
          >
            <option value="newest">{copy.sort.newest}</option>
            <option value="price-asc">{copy.sort.priceAsc}</option>
            <option value="price-desc">{copy.sort.priceDesc}</option>
          </select>
        </div>
      </div>

      <button
        onClick={() => setShowFilters(!showFilters)}
        className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing"
        aria-expanded={showFilters}
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        {showFilters ? copy.filters.close : copy.filters.open}
        {activeFilterCount > 0 && (
          <span className="rounded-full bg-racing/10 px-2 py-0.5 text-[11px] font-bold text-racing">
            {activeFilterCount}
          </span>
        )}
      </button>

      {showFilters && (
        <div className="rounded-xl border border-line bg-white p-5 shadow-sm animate-in fade-in-0 duration-200">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label htmlFor="search" className="block text-sm font-medium text-charcoal">
                {copy.filters.searchLabel}
              </label>
              <div className="relative mt-1.5">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted" aria-hidden="true" />
                <input
                  id="search"
                  type="search"
                  value={filters.q}
                  onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                  placeholder={copy.filters.searchPlaceholder}
                  className="w-full rounded-lg border border-line bg-white pl-10 pr-4 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
                />
              </div>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-charcoal">
                {copy.filters.category}
              </label>
              <select
                id="category"
                value={filters.category}
                onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value as PartCategory }))}
                className="mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-charcoal focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
              >
                <option value="">{copy.filters.any}</option>
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label} ({cat.count})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="brand" className="block text-sm font-medium text-charcoal">
                {copy.filters.brand}
              </label>
              <select
                id="brand"
                value={filters.brand}
                onChange={(e) => setFilters((f) => ({ ...f, brand: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-charcoal focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
              >
                <option value="">{copy.filters.any}</option>
                {brands.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.value} ({b.count})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="condition" className="block text-sm font-medium text-charcoal">
                {copy.filters.condition}
              </label>
              <select
                id="condition"
                value={filters.condition}
                onChange={(e) => setFilters((f) => ({ ...f, condition: e.target.value as "new" | "used" | "reconditioned" }))}
                className="mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-charcoal focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
              >
                <option value="">{copy.filters.any}</option>
                {conditions.map((c) => (
                  <option key={c.value} value={c.value}>
                    {copy.enums.condition[c.value]} ({c.count})
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-charcoal">{copy.filters.price}</label>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="number"
                  value={filters.priceMin}
                  onChange={(e) => setFilters((f) => ({ ...f, priceMin: e.target.value }))}
                  placeholder={copy.filters.priceMin}
                  className="flex-1 rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
                  min="0"
                />
                <input
                  type="number"
                  value={filters.priceMax}
                  onChange={(e) => setFilters((f) => ({ ...f, priceMax: e.target.value }))}
                  placeholder={copy.filters.priceMax}
                  className="flex-1 rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
                  min="0"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {sortedParts.length === 0 ? (
        <div className="py-16 text-center">
          <div className="mx-auto mb-4 rounded-full bg-racing/10 p-4 text-racing">
            <Filter className="size-8" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-navy">{copy.empty.title}</h3>
          <p className="mt-2 text-charcoal/70">{copy.empty.description}</p>
          {activeFilterCount > 0 && (
            <button
              onClick={handleClearFilters}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-racing px-5 py-2.5 text-sm font-semibold text-white hover:bg-racing-dark"
            >
              <X className="size-4" aria-hidden="true" />
              {copy.empty.action}
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedParts.map((part, idx) => (
            <PartCard key={part.slug} part={part} priority={idx < 4} />
          ))}
        </div>
      )}
    </div>
  );
}