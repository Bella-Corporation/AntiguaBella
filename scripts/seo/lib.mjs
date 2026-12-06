// Shared, dependency-free helpers for pre-rendering, sitemap and structured data.
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  CONTACT_EMAIL,
  PROPERTY,
  VILLA_AMENITIES,
  SHARED_FEATURES,
  VILLAS,
  PAGES,
  absoluteUrl,
} from "../../src/seo/site-data.mjs";

export const MARKER_START = "<!--seo:head-->";
export const MARKER_END = "<!--/seo:head-->";

export function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** JSON for a <script type="application/ld+json"> block; `<` is escaped so text cannot close the tag. */
export function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// ---------- structured data ----------

function postalAddress() {
  return {
    "@type": "PostalAddress",
    addressLocality: PROPERTY.locality,
    addressRegion: PROPERTY.parish,
    addressCountry: PROPERTY.countryCode,
  };
}

function organization() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    email: CONTACT_EMAIL,
    sameAs: VILLAS.map((v) => v.airbnbUrl),
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en",
  };
}

function amenityFeatures(list) {
  return list.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true }));
}

function accommodation({ bedrooms, bathrooms, maxGuests, beds }) {
  return {
    "@type": "Accommodation",
    additionalType: "EntirePlace",
    numberOfBedrooms: bedrooms,
    numberOfBathroomsTotal: bathrooms,
    occupancy: { "@type": "QuantitativeValue", maxValue: maxGuests },
    bed: beds,
  };
}

function vacationRental(villa, page) {
  return {
    "@type": "VacationRental",
    "@id": `${absoluteUrl(page.path)}#rental`,
    name: villa.name,
    identifier: villa.slug,
    url: absoluteUrl(page.path),
    description: page.description,
    image: villa.images.map(absoluteUrl),
    address: postalAddress(),
    checkinTime: PROPERTY.checkIn,
    checkoutTime: PROPERTY.checkOut,
    containsPlace: accommodation({
      bedrooms: PROPERTY.perVilla.bedrooms,
      bathrooms: PROPERTY.perVilla.bathrooms,
      maxGuests: PROPERTY.perVilla.maxGuests,
      beds: [
        { "@type": "BedDetails", typeOfBed: "King", numberOfBeds: 1 },
        { "@type": "BedDetails", typeOfBed: "Queen", numberOfBeds: 2 },
        { "@type": "BedDetails", typeOfBed: "Fold-out cot", numberOfBeds: 1 },
      ],
    }),
    amenityFeature: amenityFeatures([...VILLA_AMENITIES, ...SHARED_FEATURES]),
    petsAllowed: false,
    brand: { "@id": `${SITE_URL}/#organization` },
  };
}

function vacationRentalCombined(page) {
  return {
    "@type": "VacationRental",
    "@id": `${absoluteUrl(page.path)}#rental`,
    name: "AntiguaBella + AntiguaSoleil (both villas)",
    identifier: "both-villas",
    url: absoluteUrl(page.path),
    description: page.description,
    image: [absoluteUrl("/media/shared/pano-both.jpg"), ...VILLAS.map((v) => absoluteUrl(v.image))],
    address: postalAddress(),
    checkinTime: PROPERTY.checkIn,
    checkoutTime: PROPERTY.checkOut,
    containsPlace: accommodation({
      bedrooms: PROPERTY.combined.bedrooms,
      bathrooms: PROPERTY.combined.bathrooms,
      maxGuests: PROPERTY.combined.maxGuests,
      beds: [
        { "@type": "BedDetails", typeOfBed: "King", numberOfBeds: 2 },
        { "@type": "BedDetails", typeOfBed: "Queen", numberOfBeds: 4 },
        { "@type": "BedDetails", typeOfBed: "Fold-out cot", numberOfBeds: 2 },
      ],
    }),
    amenityFeature: amenityFeatures([...VILLA_AMENITIES, ...SHARED_FEATURES]),
    petsAllowed: false,
    brand: { "@id": `${SITE_URL}/#organization` },
  };
}

function faqPage(page) {
  return {
    "@type": "FAQPage",
    mainEntity: page.faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

function breadcrumbs(page) {
  if (!page.breadcrumb || page.path === "/") return null;
  const items = [{ name: "Home", path: "/" }];
  if (page.breadcrumbParent) items.push({ name: page.breadcrumbParent.name, path: page.breadcrumbParent.path });
  items.push({ name: page.breadcrumb, path: page.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildSchema(page) {
  const graph = [];
  for (const kind of page.schema ?? []) {
    if (kind === "organization") graph.push(organization());
    else if (kind === "website") graph.push(website());
    else if (kind === "vacationRental") graph.push(vacationRental(VILLAS.find((v) => v.slug === page.villa), page));
    else if (kind === "vacationRentalCombined") graph.push(vacationRentalCombined(page));
    else if (kind === "faq") graph.push(faqPage(page));
    else throw new Error(`Unknown schema kind "${kind}" on ${page.path}`);
  }
  const crumbs = breadcrumbs(page);
  if (crumbs) graph.push(crumbs);
  return graph.length ? { "@context": "https://schema.org", "@graph": graph } : null;
}

// ---------- head ----------

export function buildHead(page, { noindex = false } = {}) {
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(page.ogImage ?? DEFAULT_OG_IMAGE);
  const imageAlt = page.ogImageAlt ?? DEFAULT_OG_IMAGE_ALT;
  const lines = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
  ];
  if (!noindex) lines.push(`<link rel="canonical" href="${esc(url)}" />`);
  lines.push(
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt)}" />`,
  );
  if (!noindex) lines.push(`<meta property="og:url" content="${esc(url)}" />`);
  lines.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    `<meta name="twitter:image:alt" content="${esc(imageAlt)}" />`,
  );
  const schema = noindex ? null : buildSchema(page);
  if (schema) lines.push(`<script type="application/ld+json">${jsonLd(schema)}</script>`);
  return lines.map((l) => `    ${l}`).join("\n");
}

// ---------- crawlable body ----------

function linkList(links) {
  if (!links.length) return "";
  return `<nav aria-label="Related pages"><ul>${links
    .map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`)
    .join("")}</ul></nav>`;
}

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/stays", label: "The villas" },
  { href: "/stays/both-villas", label: "Both villas" },
  { href: "/group-stays", label: "Group stays" },
  { href: "/weddings", label: "Weddings" },
  { href: "/area-guide", label: "Area guide" },
  { href: "/getting-here", label: "Getting here" },
  { href: "/faq", label: "FAQ" },
  { href: "/request", label: "Send an inquiry" },
  { href: "/sitemap", label: "Site map" },
];

/**
 * Static, crawlable HTML for a page. It is placed inside #root and replaced by the React
 * app on mount; with JavaScript enabled it is visually hidden (see the inline style added
 * by the pre-renderer), so visitors never see it flash.
 */
export function buildBody(page, allPages = PAGES) {
  const parts = [];
  parts.push(`<header><a href="/">${esc(SITE_NAME)}</a></header>`);
  parts.push(`<main>`);
  if (page.eyebrow) parts.push(`<p>${esc(page.eyebrow)}</p>`);
  parts.push(`<h1>${esc(page.h1)}</h1>`);
  for (const section of page.sections ?? []) {
    parts.push(`<section>`);
    if (section.heading) parts.push(`<h2>${esc(section.heading)}</h2>`);
    for (const p of section.paragraphs ?? []) parts.push(`<p>${esc(p)}</p>`);
    if (section.list?.length) parts.push(`<ul>${section.list.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`);
    parts.push(`</section>`);
  }
  if (page.faq?.length) {
    parts.push(`<section>`);
    for (const { q, a } of page.faq) parts.push(`<h2>${esc(q)}</h2><p>${esc(a)}</p>`);
    parts.push(`</section>`);
  }
  const links = page.linksFromAllPages
    ? allPages.filter((p) => p.path !== page.path).map((p) => ({ href: p.path, label: p.breadcrumb ?? p.h1 }))
    : page.links;
  parts.push(linkList(links));
  parts.push(`</main>`);
  parts.push(`<footer>${linkList(FOOTER_LINKS)}<p>${esc(PROPERTY.locality)}, ${esc(PROPERTY.areaNote)}, Antigua. <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a></p></footer>`);
  return `<div class="seo-prerender" data-seo-prerender>${parts.join("")}</div>`;
}

// ---------- sitemap / robots ----------

export function buildSitemap(pages = PAGES, lastmod = new Date().toISOString().slice(0, 10)) {
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${esc(absoluteUrl(p.path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobots() {
  return [
    "# AntiguaBella — generated by scripts/seo/prerender.mjs",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /account",
    "Disallow: /auth",
    "Disallow: /reset-password",
    "Disallow: /bag",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

/** Route path → output file inside dist (directory index form, served by Vercel without a rewrite). */
export function outputFileFor(path) {
  return path === "/" ? "index.html" : `${path.replace(/^\//, "")}/index.html`;
}
