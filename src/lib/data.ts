/**
 * Centralized, typed access to all local JSON content.
 * Everything on the site is sourced from files in src/data — no database, no fetch.
 */
import configJson from "@/data/config.json";
import vehiclesJson from "@/data/vehicles.json";
import partsJson from "@/data/parts.json";

import enAbout from "@/data/en/about.json";
import enContact from "@/data/en/contact.json";
import enFaq from "@/data/en/faq.json";
import enHome from "@/data/en/home.json";
import enLegal from "@/data/en/legal.json";
import enNavigation from "@/data/en/navigation.json";
import enParts from "@/data/en/parts.json";
import enServices from "@/data/en/services.json";
import enSite from "@/data/en/site.json";
import enUi from "@/data/en/ui.json";
import enVehicles from "@/data/en/vehicles.json";

import bnAbout from "@/data/bn/about.json";
import bnContact from "@/data/bn/contact.json";
import bnFaq from "@/data/bn/faq.json";
import bnHome from "@/data/bn/home.json";
import bnLegal from "@/data/bn/legal.json";
import bnNavigation from "@/data/bn/navigation.json";
import bnParts from "@/data/bn/parts.json";
import bnServices from "@/data/bn/services.json";
import bnSite from "@/data/bn/site.json";
import bnUi from "@/data/bn/ui.json";
import bnVehicles from "@/data/bn/vehicles.json";

import { formatNumber, formatYear, formatPrice, localizeDigits } from "@/lib/format";
import { pickLocalized, template } from "@/lib/locale";
import type {
  AboutData,
  BrandStat,
  ContactData,
  FaqData,
  HomeData,
  LegalData,
  Locale,
  NavigationData,
  PartCategoryStat,
  PartDetail,
  PartFilters,
  PartRecord,
  PartSortKey,
  PartSummary,
  PartsData,
  ServicesData,
  ShopInfo,
  SiteConfig,
  SiteData,
  UiData,
  VehicleDetail,
  VehicleRecord,
  VehicleSummary,
  VehiclesData,
} from "@/types";

export const siteConfig = configJson as SiteConfig;

interface Dictionary {
  about: AboutData;
  contact: ContactData;
  faq: FaqData;
  home: HomeData;
  legal: LegalData;
  navigation: NavigationData;
  parts: PartsData;
  services: ServicesData;
  site: SiteData;
  ui: UiData;
  vehicles: VehiclesData;
}

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    about: enAbout as AboutData,
    contact: enContact as ContactData,
    faq: enFaq as FaqData,
    home: enHome as HomeData,
    legal: enLegal as LegalData,
    navigation: enNavigation as NavigationData,
    parts: enParts as PartsData,
    services: enServices as ServicesData,
    site: enSite as SiteData,
    ui: enUi as UiData,
    vehicles: enVehicles as VehiclesData,
  },
  bn: {
    about: bnAbout as AboutData,
    contact: bnContact as ContactData,
    faq: bnFaq as FaqData,
    home: bnHome as HomeData,
    legal: bnLegal as LegalData,
    navigation: bnNavigation as NavigationData,
    parts: bnParts as PartsData,
    services: bnServices as ServicesData,
    site: bnSite as SiteData,
    ui: bnUi as UiData,
    vehicles: bnVehicles as VehiclesData,
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/* ------------------------------------------------------------------ */
/* Vehicles                                                            */
/* ------------------------------------------------------------------ */

const vehicleRecords = vehiclesJson as VehicleRecord[];

(function assertUniqueSlugs() {
  const seen = new Set<string>();
  for (const record of vehicleRecords) {
    if (seen.has(record.slug)) {
      throw new Error(`Duplicate vehicle slug in src/data/vehicles.json: ${record.slug}`);
    }
    seen.add(record.slug);
  }
})();

export function getVehicleRecords(): VehicleRecord[] {
  return vehicleRecords;
}

export function getVehicleRecord(slug: string): VehicleRecord | undefined {
  return vehicleRecords.find((record) => record.slug === slug);
}

function brandLabel(record: VehicleRecord, locale: Locale): string {
  return dictionaries[locale].vehicles.brands[record.brand] ?? record.brand;
}

function vehicleImageAlt(record: VehicleRecord, locale: Locale, index: number): string {
  return template(dictionaries[locale].vehicles.detail.imageAlt, {
    title: pickLocalized(record.title, locale),
    number: formatNumber(index + 1, locale),
  });
}

export function toVehicleSummary(record: VehicleRecord, locale: Locale): VehicleSummary {
  const copy = dictionaries[locale].vehicles;
  const title = pickLocalized(record.title, locale);
  const label = brandLabel(record, locale);
  return {
    id: record.id,
    slug: record.slug,
    brand: record.brand,
    brandLabel: label,
    model: record.model,
    title,
    image: record.images[0] ?? "",
    imageAlt: vehicleImageAlt(record, locale, 0),
    featured: record.featured,
    sample: record.sample,
    price: record.price,
    manufacturingYear: record.manufacturingYear,
    fuelType: record.fuelType,
    transmission: record.transmission,
    condition: record.condition,
    createdAt: record.createdAt,
    searchText: [record.brand, record.model, record.title.en, record.title.bn, label]
      .join(" ")
      .toLowerCase(),
    priceLabel: formatPrice(record.price, locale, siteConfig.currency.symbol),
    yearLabel: formatYear(record.manufacturingYear, locale),
    mileageLabel: `${formatNumber(record.mileage, locale)} ${copy.card.km}`,
    fuelLabel: copy.enums.fuelType[record.fuelType],
    transmissionLabel: copy.enums.transmission[record.transmission],
    conditionLabel: copy.enums.condition[record.condition],
  };
}

export function getVehicleSummaries(locale: Locale): VehicleSummary[] {
  return vehicleRecords.map((record) => toVehicleSummary(record, locale));
}

export function getFeaturedVehicles(locale: Locale, count: number): VehicleSummary[] {
  return getVehicleSummaries(locale)
    .filter((vehicle) => vehicle.featured)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, count);
}

/** Scores other vehicles by similarity (brand, body type, fuel, price band). */
export function getRelatedVehicles(slug: string, locale: Locale, count: number): VehicleSummary[] {
  const base = getVehicleRecord(slug);
  if (!base) return [];
  return vehicleRecords
    .filter((record) => record.slug !== slug)
    .map((record) => {
      let score = 0;
      if (record.brand === base.brand) score += 4;
      if (record.bodyType === base.bodyType) score += 3;
      if (record.fuelType === base.fuelType) score += 1;
      const ratio = record.price / base.price;
      if (ratio > 0.7 && ratio < 1.4) score += 2;
      return { record, score };
    })
    .sort((a, b) => b.score - a.score || b.record.createdAt.localeCompare(a.record.createdAt))
    .slice(0, count)
    .map(({ record }) => toVehicleSummary(record, locale));
}

export function getVehicleDetail(slug: string, locale: Locale): VehicleDetail | undefined {
  const record = getVehicleRecord(slug);
  if (!record) return undefined;
  const copy = dictionaries[locale].vehicles;
  const labels = copy.detail.labels;
  const summary = toVehicleSummary(record, locale);

  return {
    summary,
    description: pickLocalized(record.description, locale),
    priceLabel: summary.priceLabel,
    year: summary.yearLabel,
    facts: [
      { key: "manufacturingYear", label: labels.manufacturingYear, value: summary.yearLabel },
      { key: "modelYear", label: labels.modelYear, value: formatYear(record.modelYear, locale) },
      { key: "mileage", label: labels.mileage, value: summary.mileageLabel },
      {
        key: "engineCapacity",
        label: labels.engineCapacity,
        value: `${formatNumber(record.engineCapacity, locale)} ${copy.card.cc}`,
      },
      { key: "fuelType", label: labels.fuelType, value: summary.fuelLabel },
      { key: "transmission", label: labels.transmission, value: summary.transmissionLabel },
      { key: "condition", label: labels.condition, value: summary.conditionLabel },
      { key: "exteriorColor", label: labels.exteriorColor, value: copy.enums.color[record.exteriorColor] },
      { key: "bodyType", label: labels.bodyType, value: copy.enums.bodyType[record.bodyType] },
    ],
    specs: record.specifications.map((spec) => ({
      label: copy.specLabels[spec.key] ?? spec.key,
      value: localizeDigits(pickLocalized(spec.value, locale), locale),
    })),
    features: record.features.map((key) => copy.featureLabels[key] ?? key),
    images: record.images.map((src, index) => ({
      src,
      alt: vehicleImageAlt(record, locale, index),
    })),
  };
}

export function getBrandStats(locale: Locale): BrandStat[] {
  const stats = new Map<string, BrandStat>();
  for (const record of vehicleRecords) {
    const existing = stats.get(record.brand);
    if (existing) existing.count += 1;
    else stats.set(record.brand, { brand: record.brand, label: brandLabel(record, locale), count: 1 });
  }
  return [...stats.values()].sort((a, b) => b.count - a.count || a.brand.localeCompare(b.brand));
}

/* ------------------------------------------------------------------ */
/* Parts                                                               */
/* ------------------------------------------------------------------ */

const partRecords = partsJson as PartRecord[];

(function assertUniquePartSlugs() {
  const seen = new Set<string>();
  for (const record of partRecords) {
    if (seen.has(record.slug)) {
      throw new Error(`Duplicate part slug in src/data/parts.json: ${record.slug}`);
    }
    seen.add(record.slug);
  }
})();

export function getPartRecords(): PartRecord[] {
  return partRecords;
}

export function getPartRecord(slug: string): PartRecord | undefined {
  return partRecords.find((record) => record.slug === slug);
}

function partCategoryLabel(record: PartRecord, locale: Locale): string {
  return dictionaries[locale].parts.enums.category[record.category];
}

function partConditionLabel(record: PartRecord, locale: Locale): string {
  return dictionaries[locale].parts.enums.condition[record.condition];
}

function partImageAlt(record: PartRecord, locale: Locale, index: number): string {
  return template(dictionaries[locale].parts.detail.imageAlt, {
    title: pickLocalized(record.title, locale),
    number: formatNumber(index + 1, locale),
  });
}

export function toPartSummary(record: PartRecord, locale: Locale): PartSummary {
  const copy = dictionaries[locale].parts;
  const title = pickLocalized(record.title, locale);
  return {
    id: record.id,
    slug: record.slug,
    title,
    category: record.category,
    categoryLabel: partCategoryLabel(record, locale),
    brand: record.brand,
    model: record.model,
    compatibleVehicles: record.compatibleVehicles,
    price: record.price,
    condition: record.condition,
    conditionLabel: partConditionLabel(record, locale),
    warrantyMonths: record.warrantyMonths,
    stockQuantity: record.stockQuantity,
    image: record.images[0] ?? "",
    imageAlt: partImageAlt(record, locale, 0),
    featured: record.featured,
    sample: record.sample,
    shopName: record.shop.name,
    shopLocation: record.shop.location,
    shopAddress: record.shop.address,
    createdAt: record.createdAt,
    searchText: [record.title.en, record.title.bn, record.brand, record.model, record.category, record.shop.name]
      .join(" ")
      .toLowerCase(),
    priceLabel: formatPrice(record.price, locale, siteConfig.currency.symbol),
    warrantyLabel: `${record.warrantyMonths} ${copy.card.warranty}`,
    stockLabel: `${record.stockQuantity} ${copy.card.stock}`,
  };
}

export function getPartSummaries(locale: Locale): PartSummary[] {
  return partRecords.map((record) => toPartSummary(record, locale));
}

export function getFeaturedParts(locale: Locale, count: number): PartSummary[] {
  return getPartSummaries(locale)
    .filter((part) => part.featured)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, count);
}

/** Scores other parts by similarity (category, brand, price band). */
export function getRelatedParts(slug: string, locale: Locale, count: number): PartSummary[] {
  const base = getPartRecord(slug);
  if (!base) return [];
  return partRecords
    .filter((record) => record.slug !== slug)
    .map((record) => {
      let score = 0;
      if (record.category === base.category) score += 4;
      if (record.brand === base.brand) score += 3;
      const ratio = record.price / base.price;
      if (ratio > 0.7 && ratio < 1.4) score += 2;
      return { record, score };
    })
    .sort((a, b) => b.score - a.score || b.record.createdAt.localeCompare(a.record.createdAt))
    .slice(0, count)
    .map(({ record }) => toPartSummary(record, locale));
}

export function getPartDetail(slug: string, locale: Locale): PartDetail | undefined {
  const record = getPartRecord(slug);
  if (!record) return undefined;
  const copy = dictionaries[locale].parts;
  const labels = copy.detail.labels;
  const summary = toPartSummary(record, locale);

  return {
    summary,
    description: pickLocalized(record.description, locale),
    priceLabel: summary.priceLabel,
    facts: [
      { key: "category", label: labels.category, value: summary.categoryLabel },
      { key: "brand", label: labels.brand, value: record.brand },
      { key: "model", label: labels.model, value: record.model },
      { key: "compatibleVehicles", label: labels.compatibleVehicles, value: record.compatibleVehicles.join(", ") },
      { key: "condition", label: labels.condition, value: summary.conditionLabel },
      { key: "warranty", label: labels.warranty, value: summary.warrantyLabel },
      { key: "stock", label: labels.stock, value: summary.stockLabel },
    ],
    specs: record.specifications.map((spec) => ({
      label: copy.specLabels[spec.key] ?? spec.key,
      value: localizeDigits(pickLocalized(spec.value, locale), locale),
    })),
    images: record.images.map((src, index) => ({
      src,
      alt: partImageAlt(record, locale, index),
    })),
    shop: record.shop,
  };
}

export function getCategoryStats(locale: Locale): PartCategoryStat[] {
  const stats = new Map<string, PartCategoryStat>();
  for (const record of partRecords) {
    const existing = stats.get(record.category);
    const label = dictionaries[locale].parts.enums.category[record.category];
    if (existing) existing.count += 1;
    else stats.set(record.category, { category: record.category, label, count: 1 });
  }
  return [...stats.values()].sort((a, b) => b.count - a.count || a.category.localeCompare(b.category));
}
