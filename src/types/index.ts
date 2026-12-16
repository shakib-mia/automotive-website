/* ------------------------------------------------------------------ */
/* Core                                                                */
/* ------------------------------------------------------------------ */

export type Locale = "en" | "bn";
export type LocalizedText = Record<Locale, string>;

export type IconName =
  | "shield-check"
  | "search"
  | "file-text"
  | "handshake"
  | "wrench"
  | "message-circle"
  | "car"
  | "key-round"
  | "clipboard-check"
  | "headset"
  | "scale"
  | "eye"
  | "target"
  | "heart-handshake"
  | "sparkles"
  | "badge-check";

export interface NavLink {
  label: string;
  /** Path without locale prefix, e.g. "/vehicles". */
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface PageIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CtaBlock {
  title: string;
  description: string;
  primary: NavLink;
  secondary?: NavLink;
}

/* ------------------------------------------------------------------ */
/* Shared configuration (src/data/config.json)                         */
/* ------------------------------------------------------------------ */

export type SocialPlatform = "facebook" | "instagram" | "youtube" | "tiktok";

export interface SiteConfig {
  defaultLocale: Locale;
  locales: Locale[];
  /** Used for canonical URLs / Open Graph. Replace with the real domain. */
  siteUrl: string;
  logo: { mark: string };
  contact: {
    phone: string;
    whatsappNumber: string;
    email: string;
    addressVerified: boolean;
    mapEmbedUrl: string;
  };
  social: { platform: SocialPlatform; label: string; url: string }[];
  currency: { code: string; symbol: string };
  ogImage: string;
}

/* ------------------------------------------------------------------ */
/* Localized site content                                              */
/* ------------------------------------------------------------------ */

export interface SiteData {
  name: string;
  tagline: string;
  description: string;
  address: string[];
  hours: { days: string; time: string }[];
  placeholders: {
    phone: string;
    email: string;
    address: string;
    whatsapp: string;
    hours: string;
  };
  footer: {
    blurb: string;
    sampleNotice: string;
    rights: string;
    navigateTitle: string;
    contactTitle: string;
    followTitle: string;
    legalTitle: string;
  };
  seo: { titleTemplate: string; ogImageAlt: string };
}

export interface NavigationData {
  main: NavLink[];
  footer: NavLink[];
  legal: NavLink[];
  cta: NavLink;
}

export interface UiData {
  skipToContent: string;
  menu: { open: string; close: string; label: string };
  language: { label: string; en: string; bn: string; switchTo: string };
  breadcrumbs: { label: string; home: string };
  cta: {
    browseVehicles: string;
    contactUs: string;
    viewDetails: string;
    viewAllVehicles: string;
    viewAllFaq: string;
    viewAllServices: string;
    viewAllParts: string;
    sendInquiry: string;
    whatsapp: string;
    callUs: string;
    returnHome: string;
    backToVehicles: string;
  };
  common: {
    featured: string;
    sample: string;
    illustrativeImage: string;
    placeholderTag: string;
    draftTag: string;
    configNotice: string;
  };
  loading: { title: string };
  error: { title: string; description: string; retry: string };
  notFound: { code: string; title: string; description: string };
  imageFallback: string;
}

export interface HomeData {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primary: NavLink;
    secondary: NavLink;
    image: ImageAsset;
    badges: string[];
  };
  featured: PageIntro & { count: number };
  why: PageIntro & { items: { icon: IconName; title: string; description: string }[] };
  services: PageIntro & { count: number };
  brands: PageIntro & { countLabel: string };
  trust: PageIntro & {
    steps: { title: string; description: string }[];
    disclaimer: string;
  };
  promo: PageIntro & {
    cta: NavLink;
    image: ImageAsset;
    points: string[];
  };
  faq: PageIntro & { count: number };
  parts: PageIntro & { count: number };
  contactCta: CtaBlock;
}

export interface AboutData {
  hero: PageIntro & { image: ImageAsset };
  intro: { title: string; paragraphs: string[]; placeholderNote: string };
  philosophy: { eyebrow: string; title: string; text: string; image: ImageAsset };
  mission: { title: string; text: string };
  vision: { title: string; text: string };
  values: { title: string; items: { icon: IconName; title: string; description: string }[] };
  why: { title: string; items: string[] };
  editorial: { image: ImageAsset; caption: string };
  cta: CtaBlock;
}

export interface ServiceItem {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  points: string[];
}

export interface ServicesData {
  hero: PageIntro;
  notice: string;
  items: ServiceItem[];
  process: { title: string; steps: { title: string; description: string }[] };
  cta: CtaBlock;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export interface FaqData {
  hero: PageIntro;
  categories: FaqCategory[];
  cta: CtaBlock;
}

export interface ContactFormCopy {
  title: string;
  description: string;
  labels: {
    name: string;
    phone: string;
    email: string;
    subject: string;
    message: string;
  };
  placeholders: {
    name: string;
    phone: string;
    email: string;
    subject: string;
    message: string;
  };
  optional: string;
  submit: string;
  submitting: string;
  errors: {
    required: string;
    name: string;
    phone: string;
    email: string;
    message: string;
  };
  status: {
    successTitle: string;
    successBody: string;
    popupBlockedTitle: string;
    popupBlockedBody: string;
    openManually: string;
    notConfiguredTitle: string;
    notConfiguredBody: string;
    invalid: string;
  };
  whatsapp: {
    greeting: string;
    name: string;
    phone: string;
    email: string;
    subject: string;
    message: string;
    vehicle: string;
  };
  defaultSubject: string;
  vehicleSubject: string;
}

export interface ContactData {
  hero: PageIntro;
  info: {
    title: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    notice: string;
  };
  form: ContactFormCopy;
  whatsapp: { title: string; description: string; button: string; message: string };
  map: { title: string; unavailable: string };
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDocument {
  title: string;
  description: string;
  draftNotice: string;
  updatedNote: string;
  sections: LegalSection[];
}

export interface LegalData {
  draftBadge: string;
  privacy: LegalDocument;
  terms: LegalDocument;
}

/* ------------------------------------------------------------------ */
/* Vehicles                                                            */
/* ------------------------------------------------------------------ */

export type FuelType = "petrol" | "octane" | "diesel" | "hybrid" | "cng" | "electric";
export type Transmission = "automatic" | "manual";
export type Condition = "new" | "used" | "reconditioned";
export type BodyType = "sedan" | "hatchback" | "suv" | "pickup" | "microbus";
export type ExteriorColor = "white" | "black" | "silver" | "grey" | "blue" | "green" | "red";

/** Raw, language-neutral vehicle record from src/data/vehicles.json. */
export interface VehicleRecord {
  id: string;
  slug: string;
  brand: string;
  model: string;
  title: LocalizedText;
  bodyType: BodyType;
  manufacturingYear: number;
  modelYear: number;
  price: number;
  mileage: number;
  engineCapacity: number;
  fuelType: FuelType;
  transmission: Transmission;
  condition: Condition;
  exteriorColor: ExteriorColor;
  images: string[];
  description: LocalizedText;
  specifications: { key: string; value: LocalizedText }[];
  features: string[];
  featured: boolean;
  sample: boolean;
  createdAt: string;
}

export interface VehiclesData {
  page: PageIntro & { sampleNotice: string };
  filters: {
    title: string;
    open: string;
    close: string;
    searchLabel: string;
    searchPlaceholder: string;
    brand: string;
    price: string;
    priceMin: string;
    priceMax: string;
    year: string;
    yearFrom: string;
    yearTo: string;
    fuelType: string;
    transmission: string;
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
    fuelType: Record<FuelType, string>;
    transmission: Record<Transmission, string>;
    condition: Record<Condition, string>;
    bodyType: Record<BodyType, string>;
    color: Record<ExteriorColor, string>;
  };
  brands: Record<string, string>;
  specLabels: Record<string, string>;
  featureLabels: Record<string, string>;
  card: { featured: string; sample: string; km: string; cc: string };
  detail: {
    labels: {
      price: string;
      manufacturingYear: string;
      modelYear: string;
      mileage: string;
      engineCapacity: string;
      fuelType: string;
      transmission: string;
      condition: string;
      exteriorColor: string;
      bodyType: string;
    };
    overview: string;
    specifications: string;
    features: string;
    gallery: string;
    galleryPrev: string;
    galleryNext: string;
    galleryThumb: string;
    related: string;
    relatedDescription: string;
    imageNotice: string;
    sampleNotice: string;
    inquiry: { title: string; description: string; button: string; whatsapp: string; phone: string };
    whatsappMessage: string;
    imageAlt: string;
  };
}

/** Localized, display-ready vehicle used by cards and the client-side explorer. */
export interface VehicleSummary {
  id: string;
  slug: string;
  brand: string;
  brandLabel: string;
  model: string;
  title: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  sample: boolean;
  /* raw values for filtering/sorting */
  price: number;
  manufacturingYear: number;
  fuelType: FuelType;
  transmission: Transmission;
  condition: Condition;
  createdAt: string;
  searchText: string;
  /* display strings */
  priceLabel: string;
  yearLabel: string;
  mileageLabel: string;
  fuelLabel: string;
  transmissionLabel: string;
  conditionLabel: string;
}

export type SortKey = "newest" | "price-asc" | "price-desc";

export interface VehicleFilters {
  q: string;
  brand: string;
  priceMin: string;
  priceMax: string;
  yearFrom: string;
  yearTo: string;
  fuel: string;
  transmission: string;
  condition: string;
  sort: SortKey;
}

export interface VehicleDetail {
  summary: VehicleSummary;
  description: string;
  facts: { key: string; label: string; value: string }[];
  specs: { label: string; value: string }[];
  features: string[];
  images: ImageAsset[];
  priceLabel: string;
  year: string;
}

export interface BrandStat {
  brand: string;
  label: string;
  count: number;
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterOptions {
  brands: FilterOption[];
  years: number[];
  fuels: FilterOption[];
  transmissions: FilterOption[];
  conditions: FilterOption[];
}

/* ------------------------------------------------------------------ */
/* Parts                                                               */
/* ------------------------------------------------------------------ */

export type PartCategory =
  | "engine"
  | "transmission"
  | "suspension"
  | "brakes"
  | "electrical"
  | "body"
  | "interior"
  | "cooling"
  | "exhaust"
  | "steering";

export type PartCondition = "new" | "used" | "reconditioned";

/** Raw, language-neutral part record from src/data/parts.json. */
export interface PartRecord {
  id: string;
  slug: string;
  title: LocalizedText;
  category: PartCategory;
  brand: string;
  model: string;
  compatibleVehicles: string[];
  price: number;
  condition: PartCondition;
  warrantyMonths: number;
  stockQuantity: number;
  images: string[];
  description: LocalizedText;
  specifications: { key: string; value: LocalizedText }[];
  shop: {
    name: string;
    location: string;
    address: string;
    phone: string;
    email: string;
    whatsappNumber: string;
    hours: string;
    rating: number;
    verified: boolean;
  };
  featured: boolean;
  sample: boolean;
  createdAt: string;
}

export interface PartsData {
  page: PageIntro & { sampleNotice: string };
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
    condition: Record<PartCondition, string>;
  };
  brands: Record<string, string>;
  specLabels: Record<string, string>;
  card: { featured: string; sample: string; stock: string; warranty: string };
  detail: {
    labels: {
      price: string;
      category: string;
      brand: string;
      model: string;
      compatibleVehicles: string;
      condition: string;
      warranty: string;
      stock: string;
      shopName: string;
      shopLocation: string;
      shopAddress: string;
      shopPhone: string;
      shopEmail: string;
      shopHours: string;
      shopRating: string;
    };
    overview: string;
    specifications: string;
    gallery: string;
    galleryPrev: string;
    galleryNext: string;
    galleryThumb: string;
    related: string;
    relatedDescription: string;
    imageNotice: string;
    sampleNotice: string;
    inquiry: { title: string; description: string; button: string; whatsapp: string; phone: string };
    whatsappMessage: string;
    imageAlt: string;
  };
}

/** Localized, display-ready part used by cards and the client-side explorer. */
export interface PartSummary {
  id: string;
  slug: string;
  title: string;
  category: PartCategory;
  categoryLabel: string;
  brand: string;
  model: string;
  compatibleVehicles: string[];
  price: number;
  condition: PartCondition;
  conditionLabel: string;
  warrantyMonths: number;
  stockQuantity: number;
  image: string;
  imageAlt: string;
  featured: boolean;
  sample: boolean;
  shopName: string;
  shopLocation: string;
  shopAddress: string;
  createdAt: string;
  searchText: string;
  priceLabel: string;
  warrantyLabel: string;
  stockLabel: string;
}

export type PartSortKey = "newest" | "price-asc" | "price-desc";

export interface PartFilters {
  q: string;
  category: string;
  brand: string;
  priceMin: string;
  priceMax: string;
  condition: string;
  sort: PartSortKey;
}

export interface PartDetail {
  summary: PartSummary;
  description: string;
  facts: { key: string; label: string; value: string }[];
  specs: { label: string; value: string }[];
  images: ImageAsset[];
  priceLabel: string;
  shop: {
    name: string;
    location: string;
    address: string;
    phone: string;
    email: string;
    whatsappNumber: string;
    hours: string;
    rating: number;
    verified: boolean;
  };
}

export interface PartCategoryStat {
  category: PartCategory;
  label: string;
  count: number;
}

export interface ShopInfo {
  name: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  whatsappNumber: string;
  hours: string;
  rating: number;
  verified: boolean;
}
