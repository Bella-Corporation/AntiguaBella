export interface SeoLink {
  href: string;
  label: string;
}

export interface SeoSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface SeoFaq {
  q: string;
  a: string;
}

export interface SeoPage {
  path: string;
  render: "app" | "content";
  title: string;
  description: string;
  h1: string;
  eyebrow?: string;
  villa?: string;
  priority: number;
  changefreq: string;
  breadcrumb?: string;
  breadcrumbParent?: { path: string; name: string };
  ogImage?: string;
  ogImageAlt?: string;
  schema?: string[];
  sections?: SeoSection[];
  faq?: SeoFaq[];
  links: SeoLink[];
  linksFromAllPages?: boolean;
}

export interface SeoVilla {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  images: string[];
  airbnbUrl: string;
}

export declare const SITE_URL: string;
export declare const SITE_NAME: string;
export declare const DEFAULT_OG_IMAGE: string;
export declare const DEFAULT_OG_IMAGE_ALT: string;
export declare const CONTACT_EMAIL: string;
export declare const PROPERTY: {
  sourceVersion: string;
  locality: string;
  areaNote: string;
  parish: string;
  country: string;
  countryCode: string;
  villaNames: string[];
  perVilla: { bedrooms: number; bathrooms: number; maxGuests: number; beds: string };
  combined: { bedrooms: number; bathrooms: number; maxGuests: number };
  infantsExcluded: boolean;
  singleStory: boolean;
  pool: string;
  checkIn: string;
  checkOut: string;
  checkInLabel: string;
  checkOutLabel: string;
  nearestBeach: string;
  otherBeach: string;
  houseRules: string[];
};
export declare const VILLA_AMENITIES: string[];
export declare const SHARED_FEATURES: string[];
export declare const VILLAS: SeoVilla[];
export declare const PAGES: SeoPage[];
export declare const APP_ONLY_ROUTES: string[];
export declare const REDIRECTS: { source: string; destination: string }[];
export declare const ALIAS_REWRITES: { source: string; destination: string }[];
export declare function absoluteUrl(path: string): string;
export declare function getPage(path: string): SeoPage | undefined;
