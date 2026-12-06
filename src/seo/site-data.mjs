/**
 * AntiguaBella — single source of truth for SEO.
 *
 * Plain JavaScript (no imports) so it can be read by:
 *   - the React app (titles, descriptions, canonical, content pages), and
 *   - the build scripts in scripts/seo (pre-rendering, sitemap, structured data, checks)
 *     without TypeScript tooling.
 *
 * Property facts below come from "02_Property_Master — Version 1.2 (CURRENT)", 3 Dec 2026.
 * Do not add facts that the Property Master does not confirm. Change facts here first;
 * `npm run seo:check` fails the build when other files contradict them.
 */

export const SITE_URL = "https://antiguabella.com";
export const SITE_NAME = "AntiguaBella";
export const DEFAULT_OG_IMAGE = "/media/antiguabella/01-homepage-pool-terrace-1280.jpg";
export const DEFAULT_OG_IMAGE_ALT = "Pool and terracotta terrace with a white pergola and coastal view";
export const CONTACT_EMAIL = "concierge@antiguabella.com";

/** Property Master v1.2 — approved, publishable facts only. */
export const PROPERTY = {
  sourceVersion: "Property Master v1.2 (2026-12-03)",
  locality: "Jennings New Extension",
  areaNote: "just outside Jolly Harbour (not within Jolly Harbour)",
  parish: "Saint Mary",
  country: "Antigua and Barbuda",
  countryCode: "AG",
  villaNames: ["AntiguaBella", "AntiguaSoleil"],
  perVilla: {
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 7,
    beds: "one king bed (main bedroom, en-suite), two queen beds and one fold-out cot",
  },
  combined: {
    bedrooms: 6,
    bathrooms: 4,
    maxGuests: 14,
  },
  infantsExcluded: true,
  singleStory: true,
  pool: "Shared swimming pool (three-foot shallow end, six-foot deep end). Private to your party when you rent both villas.",
  checkIn: "16:00",
  checkOut: "10:00",
  checkInLabel: "4:00 p.m.",
  checkOutLabel: "10:00 a.m.",
  nearestBeach: "Mosquito Cove Beach (also called Royal Cove), about a ten-minute walk",
  otherBeach: "Hermitage Beach is another nearby beach",
  houseRules: ["No smoking indoors (smoking permitted outdoors)", "No pets", "No parties unless authorized by the property manager or owner"],
};

/** Amenities shared by both villas (Property Master sections 3–6). */
export const VILLA_AMENITIES = [
  "Air conditioning in every bedroom, the living room and kitchen",
  "Wi-Fi (no speed or reliability guarantee)",
  "Televisions, indoor fans and hot water",
  "Bed linens, bath towels and beach towels",
  "Kitchen with convection oven, four-burner stove, microwave, refrigerator, freezer and coffee maker",
  "Washing machine and clothes-drying line",
  "Outdoor dining table seating up to eight",
  "Bar-height table for two, two sun loungers and an outdoor couch",
  "Grill, outdoor fans and lighting",
  "Parking for one vehicle",
  "Kayak with two paddles and two life jackets",
];

export const SHARED_FEATURES = [
  "Swimming pool with a three-foot shallow end and a six-foot deep end",
  "Backyard patio and outdoor entertaining area",
  "Gazebo with seating for roughly six to eight people",
  "Swinging chair at the front",
  "Fruit garden — mangoes, pomegranates, soursop, papaya and more, by season",
];

export const VILLAS = [
  {
    slug: "antiguabella",
    name: "AntiguaBella",
    image: "/media/antiguabella/01-homepage-pool-terrace-1280.jpg",
    imageAlt: "Pool and terracotta terrace with a white pergola and coastal view",
    images: [
      "/media/antiguabella/01-homepage-pool-terrace-1280.jpg",
      "/media/antiguabella/05-living-room.jpg",
      "/media/antiguabella/07-canopy-bedroom.jpg",
      "/media/antiguabella/09-kitchen.jpg",
    ],
    airbnbUrl: "https://www.airbnb.com/rooms/46730249",
  },
  {
    slug: "antiguasoleil",
    name: "AntiguaSoleil",
    image: "/media/antiguasoleil/pool-framed.jpg",
    imageAlt: "Covered terrace and pool at AntiguaSoleil, looking toward the coast",
    images: [
      "/media/antiguasoleil/pool-framed.jpg",
      "/media/antiguasoleil/pool-wide.jpg",
      "/media/antiguasoleil/living-doors.jpg",
      "/media/antiguasoleil/teal-bedroom.jpg",
    ],
    airbnbUrl: "https://www.airbnb.com/rooms/24248006",
  },
];

const occupancyLine =
  "Up to seven overnight guests per villa, or fourteen across both villas with no more than seven in either. Infants are not counted.";

const inquiryLink = { href: "/request", label: "Send an inquiry" };
const bothInquiryLink = { href: "/request?villa=BothVillas", label: "Inquire about both villas" };

/**
 * Indexable pages. `render: "content"` pages are rendered entirely from this data by
 * src/pages/SeoContentPage.tsx. `render: "app"` pages keep their existing React layout;
 * `sections` then holds the crawlable static summary used for pre-rendering only.
 */
export const PAGES = [
  {
    path: "/",
    render: "app",
    title: "AntiguaBella & AntiguaSoleil — Sea-View Villas near Jolly Harbour, Antigua",
    description:
      "Two neighboring three-bedroom villas in Jennings New Extension, just outside Jolly Harbour, Antigua. Shared pool, ocean views, up to 14 guests when you rent both.",
    h1: "AntiguaBella & AntiguaSoleil — two neighboring villas near Jolly Harbour, Antigua",
    priority: 1.0,
    changefreq: "weekly",
    schema: ["organization", "website"],
    sections: [
      {
        paragraphs: [
          "AntiguaBella and AntiguaSoleil are two neighboring single-story vacation villas in Jennings New Extension, just outside Jolly Harbour on Antigua's west coast. Each villa has three bedrooms and two bathrooms, with ocean views from the patios and bedrooms.",
          "Rent one villa, or rent both for six bedrooms, four bathrooms and up to fourteen guests — the swimming pool is then private to your party. Mosquito Cove Beach is about a ten-minute walk away.",
        ],
      },
    ],
    links: [
      { href: "/stays", label: "The villas" },
      { href: "/stays/both-villas", label: "Rent both villas" },
      { href: "/group-stays", label: "Group stays" },
      { href: "/weddings", label: "Wedding guest accommodation" },
      { href: "/area-guide", label: "Jennings & Jolly Harbour area guide" },
      { href: "/faq", label: "Frequently asked questions" },
      inquiryLink,
    ],
  },
  {
    path: "/stays",
    render: "app",
    title: "Villas near Jolly Harbour, Antigua — AntiguaBella & AntiguaSoleil",
    description:
      "Compare AntiguaBella and AntiguaSoleil: three-bedroom, two-bathroom villas with a shared pool in Jennings New Extension, just outside Jolly Harbour. Up to 7 guests each.",
    h1: "The villas",
    priority: 0.9,
    changefreq: "weekly",
    breadcrumb: "The villas",
    sections: [
      {
        paragraphs: [
          "Two neighboring villas, each with three bedrooms, two bathrooms, a kitchen and a living room. " + occupancyLine,
          PROPERTY.pool,
        ],
      },
    ],
    links: [
      { href: "/stays/antiguabella", label: "AntiguaBella" },
      { href: "/stays/antiguasoleil", label: "AntiguaSoleil" },
      { href: "/stays/both-villas", label: "Both villas together" },
      inquiryLink,
    ],
  },
  ...VILLAS.map((v) => {
    const other = VILLAS.find((o) => o.slug !== v.slug);
    return {
      path: `/stays/${v.slug}`,
      render: "app",
      villa: v.slug,
      title: `${v.name} — 3-Bedroom Villa with Pool near Jolly Harbour, Antigua`,
      description: `${v.name}: a single-story three-bedroom, two-bathroom villa in Jennings New Extension, just outside Jolly Harbour. Shared pool, ocean views, up to 7 guests.`,
      h1: v.name,
      ogImage: v.image,
      ogImageAlt: v.imageAlt,
      priority: 0.9,
      changefreq: "weekly",
      breadcrumb: v.name,
      breadcrumbParent: { path: "/stays", name: "The villas" },
      schema: ["vacationRental"],
      sections: [
        {
          paragraphs: [
            `${v.name} is a single-story vacation villa in Jennings New Extension, just outside Jolly Harbour (not within it). It has three bedrooms and two bathrooms: a main bedroom with a king bed and private en-suite bathroom, two bedrooms with a queen bed each, and a fold-out cot.`,
            "Up to seven overnight guests, not counting infants. " + PROPERTY.pool,
            `You can inquire about ${v.name} on its own or together with its neighbor, ${other.name}.`,
          ],
        },
        { heading: "In the villa", list: VILLA_AMENITIES },
        { heading: "Shared with the neighboring villa", list: SHARED_FEATURES },
      ],
      links: [
        { href: `/stays/${other.slug}`, label: other.name },
        { href: "/stays/both-villas", label: "Rent both villas" },
        inquiryLink,
      ],
    };
  }),
  {
    path: "/stays/both-villas",
    render: "content",
    title: "Rent Both Villas — 6 Bedrooms for up to 14 Guests near Jolly Harbour, Antigua",
    description:
      "Book AntiguaBella and AntiguaSoleil together: six bedrooms, four bathrooms and a pool private to your party, for up to 14 guests just outside Jolly Harbour, Antigua.",
    h1: "Both villas together: six bedrooms for up to fourteen guests",
    eyebrow: "AntiguaBella + AntiguaSoleil",
    priority: 0.9,
    changefreq: "monthly",
    breadcrumb: "Both villas",
    breadcrumbParent: { path: "/stays", name: "The villas" },
    ogImage: "/media/shared/pano-both.jpg",
    ogImageAlt: "AntiguaBella and AntiguaSoleil side by side",
    schema: ["vacationRentalCombined"],
    sections: [
      {
        paragraphs: [
          "AntiguaBella and AntiguaSoleil sit side by side on one fenced property in Jennings New Extension, just outside Jolly Harbour. Renting both gives one group six bedrooms, four bathrooms, two kitchens and two living rooms — with the swimming pool private to your party.",
          "Each villa keeps its own front door, kitchen and outdoor dining area, so a large group can spread out and still share the pool, patio and gazebo.",
        ],
      },
      {
        heading: "At a glance",
        list: [
          "6 bedrooms: 2 king bedrooms with en-suite bathrooms, 4 queen bedrooms, plus 2 fold-out cots",
          "4 bathrooms, all with showers (no bathtubs)",
          "Up to 14 overnight guests, no more than 7 in either villa; infants are not counted",
          "2 kitchens, 2 living rooms and 2 outdoor dining tables seating up to eight each",
          "Swimming pool private to your party, with a three-foot shallow end and a six-foot deep end",
          "Shared patio, gazebo, swinging chair and seasonal fruit garden",
          "Parking for two vehicles (one per villa) and two kayaks",
          "Both villas are single-story",
        ],
      },
      {
        heading: "Who it suits",
        paragraphs: [
          "Families travelling across generations, friends sharing a milestone trip, wedding parties and small retreats. See group stays and wedding guest accommodation for planning notes.",
        ],
      },
      {
        heading: "Good to know",
        list: [
          `Check-in from ${PROPERTY.checkInLabel}; check-out by ${PROPERTY.checkOutLabel} (Antigua time).`,
          "Visitors are welcome, with no more than fifteen people present at a villa at once, including registered guests. This does not change overnight occupancy.",
          "No parties unless authorized in advance by the property manager or owner.",
          "Rates for both villas are quoted on inquiry.",
        ],
      },
    ],
    links: [bothInquiryLink, { href: "/group-stays", label: "Group stays" }, { href: "/weddings", label: "Wedding guest accommodation" }, { href: "/faq", label: "FAQ" }],
  },
  {
    path: "/group-stays",
    render: "content",
    title: "Group Villa Stays in Antigua — Family Reunions & Retreats near Jolly Harbour",
    description:
      "Plan a family reunion, friends' trip or small retreat in Antigua: two neighboring villas with six bedrooms, a shared pool and room for up to 14 guests near Jolly Harbour.",
    h1: "Group stays in Antigua: family reunions, friends' trips and retreats",
    eyebrow: "Group stays",
    priority: 0.8,
    changefreq: "monthly",
    breadcrumb: "Group stays",
    sections: [
      {
        paragraphs: [
          "Two neighboring villas on one property make it simple to keep a group together without sharing every room. Rent both AntiguaBella and AntiguaSoleil for six bedrooms and up to fourteen overnight guests, or one villa for up to seven.",
        ],
      },
      {
        heading: "Family reunions",
        paragraphs: [
          "Two separate kitchens and living rooms let households keep their own rhythm, then meet at the pool, the patio or the gazebo. Both villas are single-story, with no stairs inside. The pool has a three-foot shallow end.",
        ],
      },
      {
        heading: "Friends' trips and milestone birthdays",
        paragraphs: [
          "Each villa has a king en-suite bedroom and two queen bedrooms. Outdoor dining tables seat up to eight at each villa, and each villa has its own grill.",
        ],
      },
      {
        heading: "Small retreats",
        paragraphs: [
          "The shared gazebo seats roughly six to eight people, and the patio offers space for gatherings in the open air. Wi-Fi is provided, though speed and reliability are not guaranteed.",
        ],
      },
      {
        heading: "Planning notes",
        list: [
          "Overnight occupancy: up to 7 per villa and 14 across both; infants are not counted.",
          "Visitors: no more than fifteen people present at a villa at once, including registered guests.",
          "Parties and events need advance authorization from the property manager or owner.",
          "Parking: one vehicle per villa.",
        ],
      },
    ],
    links: [bothInquiryLink, { href: "/stays/both-villas", label: "Both villas at a glance" }, { href: "/getting-here", label: "Getting here" }, { href: "/area-guide", label: "Area guide" }],
  },
  {
    path: "/weddings",
    render: "content",
    title: "Wedding Guest Accommodation in Antigua — Villas near Jolly Harbour",
    description:
      "Stay together for a wedding in Antigua: two neighboring villas near Jolly Harbour with six bedrooms, a shared pool and room for up to 14 overnight guests.",
    h1: "Wedding guest accommodation near Jolly Harbour, Antigua",
    eyebrow: "Weddings",
    priority: 0.8,
    changefreq: "monthly",
    breadcrumb: "Weddings",
    sections: [
      {
        paragraphs: [
          "AntiguaBella and AntiguaSoleil are a place for the wedding party or close family to stay together — getting ready, sharing meals and relaxing by the pool between celebrations held elsewhere on the island.",
        ],
      },
      {
        heading: "Room for the wedding party",
        list: [
          "Rent both villas for six bedrooms and up to fourteen overnight guests (infants not counted).",
          "Two king en-suite bedrooms — one in each villa — suit the couple and parents or another couple.",
          "The pool is private to your party when you rent both villas.",
          "Two kitchens and two outdoor dining tables seating up to eight each.",
        ],
      },
      {
        heading: "Hosting at the villas",
        paragraphs: [
          "The villas are accommodation, not an event venue. No parties are permitted unless the property manager or owner authorizes them in advance, and no more than fifteen people may be present at a villa at once, including registered guests. Ask about your plans when you inquire.",
        ],
      },
    ],
    links: [bothInquiryLink, { href: "/group-stays", label: "Group stays" }, { href: "/getting-here", label: "Getting here" }],
  },
  {
    path: "/area-guide",
    render: "content",
    title: "Jennings & Jolly Harbour Area Guide — Beaches near AntiguaBella, Antigua",
    description:
      "Where the villas are: Jennings New Extension, just outside Jolly Harbour on Antigua's west coast. Mosquito Cove Beach is about a ten-minute walk; Hermitage Beach is nearby.",
    h1: "The area: Jennings New Extension, just outside Jolly Harbour",
    eyebrow: "Area guide",
    priority: 0.7,
    changefreq: "monthly",
    breadcrumb: "Area guide",
    ogImage: "/media/shared/coast-bay.jpg",
    ogImageAlt: "Bay on Antigua's west coast",
    sections: [
      {
        paragraphs: [
          "The villas are in Jennings New Extension, a residential area just outside Jolly Harbour in the parish of Saint Mary, on Antigua's west coast. They are not inside the Jolly Harbour community. There is no formal street address; confirmed guests receive a map pin.",
        ],
      },
      {
        heading: "Beaches",
        list: [
          "Mosquito Cove Beach (also called Royal Cove) — about a ten-minute walk.",
          "Hermitage Beach — another nearby beach.",
          "Management describes both as suitable for swimming, subject to weather and sea conditions.",
        ],
      },
      {
        heading: "Jolly Harbour",
        paragraphs: [
          "Jolly Harbour, next door, is a marina community. It is a natural first stop for groceries, dining and boating; ask us for current recommendations when you inquire.",
        ],
      },
      {
        heading: "At the villas",
        paragraphs: [
          "Each villa has its own kayak with paddles and life jackets, and the fruit garden offers mangoes, pomegranates, soursop, papaya and more, depending on the season.",
        ],
      },
    ],
    links: [{ href: "/getting-here", label: "Getting here" }, { href: "/stays", label: "The villas" }, inquiryLink],
  },
  {
    path: "/getting-here",
    render: "content",
    title: "Getting to AntiguaBella — Arrival, Check-in & Transport in Antigua",
    description:
      "Arriving at AntiguaBella and AntiguaSoleil: V.C. Bird International Airport, getting to Jennings New Extension near Jolly Harbour, parking and check-in times.",
    h1: "Getting here and arrival",
    eyebrow: "Arrival",
    priority: 0.6,
    changefreq: "monthly",
    breadcrumb: "Getting here",
    sections: [
      {
        heading: "Flying in",
        paragraphs: [
          "Antigua's international airport is V.C. Bird International Airport (ANU), near the capital, St. John's. The villas are in Jennings New Extension, just outside Jolly Harbour on the west coast.",
        ],
      },
      {
        heading: "From the airport",
        paragraphs: [
          "You can reach the villas by taxi or rental car. Each villa has parking for one vehicle. There is no formal street address; directions and a map pin are provided to confirmed guests.",
        ],
      },
      {
        heading: "Check-in and check-out",
        list: [
          `Check-in from ${PROPERTY.checkInLabel}; check-out by ${PROPERTY.checkOutLabel}, Antigua local time.`,
          "Early check-in or late check-out may be possible for US$100 per hour per reservation, subject to availability and approval.",
          "Front doors have electronic locks with access codes; access details are provided to confirmed guests.",
        ],
      },
    ],
    links: [{ href: "/area-guide", label: "Area guide" }, { href: "/faq", label: "FAQ" }, inquiryLink],
  },
  {
    path: "/faq",
    render: "content",
    title: "FAQ — AntiguaBella & AntiguaSoleil Villas, Antigua",
    description:
      "Answers about AntiguaBella and AntiguaSoleil: guest limits, bedrooms, the shared pool, beaches, check-in times, house rules and renting both villas.",
    h1: "Frequently asked questions",
    eyebrow: "FAQ",
    priority: 0.7,
    changefreq: "monthly",
    breadcrumb: "FAQ",
    schema: ["faq"],
    faq: [
      { q: "Where are the villas?", a: "In Jennings New Extension, just outside Jolly Harbour (not within it), in the parish of Saint Mary on Antigua's west coast." },
      { q: "How many guests can stay?", a: "Up to seven overnight guests per villa, or fourteen when you rent both, with no more than seven in either villa. Infants are not counted." },
      { q: "How many bedrooms and bathrooms are there?", a: "Each villa has three bedrooms and two bathrooms: a king bedroom with an en-suite bathroom and two queen bedrooms, plus a fold-out cot. Both villas together have six bedrooms and four bathrooms." },
      { q: "Is the pool private?", a: "The pool is shared between the two villas. When the same party rents both villas, the pool is private to that party." },
      { q: "How far is the beach?", a: "Mosquito Cove Beach (also called Royal Cove) is about a ten-minute walk. Hermitage Beach is another nearby beach." },
      { q: "What are the check-in and check-out times?", a: "Check-in is from 4:00 p.m. and check-out is by 10:00 a.m., Antigua time. Early check-in or late check-out may be possible for US$100 per hour per reservation, subject to availability and approval." },
      { q: "Are the villas single-story?", a: "Yes. Both villas are single-story, with no stairs for guests inside." },
      { q: "Is there air conditioning?", a: "Yes, in every bedroom, the living room and the kitchen. Bathrooms and laundry areas are not air-conditioned." },
      { q: "Are pets or smoking allowed?", a: "Pets are not allowed. Smoking is not allowed indoors but is permitted outdoors." },
      { q: "Can we host a party or wedding event?", a: "Parties need advance authorization from the property manager or owner, and no more than fifteen people may be present at a villa at once, including registered guests." },
      { q: "Is there a dishwasher or a dryer?", a: "There is no dishwasher. Guests have a washing machine and a clothes-drying line; there is no guest tumble dryer." },
      { q: "How do I book?", a: "Send an inquiry with your dates and group size and we will reply with availability and a quote." },
    ],
    links: [inquiryLink, { href: "/stays/both-villas", label: "Rent both villas" }, { href: "/getting-here", label: "Getting here" }],
  },
  {
    path: "/support",
    render: "app",
    title: "Support & Assistance — AntiguaBella",
    description: "Questions about the AntiguaBella and AntiguaSoleil villas or an existing inquiry.",
    h1: "Support & Assistance",
    priority: 0.4,
    changefreq: "yearly",
    breadcrumb: "Support",
    sections: [{ paragraphs: [`Questions about the villas or an existing inquiry? Email ${CONTACT_EMAIL} or send a request.`] }],
    links: [inquiryLink, { href: "/faq", label: "FAQ" }],
  },
  {
    path: "/privacy",
    render: "app",
    title: "Privacy Policy — AntiguaBella",
    description: "How AntiguaBella collects, uses, and protects your personal information and inquiry data.",
    h1: "Privacy Policy",
    priority: 0.2,
    changefreq: "yearly",
    breadcrumb: "Privacy",
    sections: [],
    links: [],
  },
  {
    path: "/terms",
    render: "app",
    title: "Terms of Service — AntiguaBella",
    description: "The terms and conditions governing use of AntiguaBella's website and inquiry-led arrangement services.",
    h1: "Terms of Service",
    priority: 0.2,
    changefreq: "yearly",
    breadcrumb: "Terms",
    sections: [],
    links: [],
  },
  {
    path: "/sitemap",
    render: "app",
    title: "Site Map — AntiguaBella",
    description: "An index of every AntiguaBella website page: the villas, group stays, weddings, area guide, FAQ and inquiries.",
    h1: "Site Map",
    priority: 0.2,
    changefreq: "monthly",
    breadcrumb: "Site map",
    sections: [],
    linksFromAllPages: true,
    links: [],
  },
];

/**
 * Client-only routes: served by the app shell with `noindex`, excluded from the sitemap.
 * Every route in src/App.tsx must be listed in PAGES or here (checked by seo:check).
 */
export const APP_ONLY_ROUTES = [
  "/request",
  "/request/confirmed",
  "/bag",
  "/book",
  "/account",
  "/account/settings",
  "/account/appointments",
  "/account/journey",
  "/auth",
  "/reset-password",
];

/** Permanent redirects (served by Vercel; mirrored in vercel.json and checked). */
export const REDIRECTS = [
  { source: "/blog", destination: "/" },
  { source: "/payment", destination: "/request" },
  { source: "/villas", destination: "/stays" },
];

/**
 * Legacy capitalized villa URLs. Served as rewrites (not redirects) because rewriting a path
 * to its own lowercase file can never loop, whatever the host's case sensitivity. The page's
 * canonical tag points search engines at the lowercase URL.
 */
export const ALIAS_REWRITES = [
  { source: "/stays/AntiguaBella", destination: "/stays/antiguabella/index.html" },
  { source: "/stays/AntiguaSoleil", destination: "/stays/antiguasoleil/index.html" },
];

export function absoluteUrl(path) {
  if (/^https?:\/\//.test(path)) return path;
  return SITE_URL + (path === "/" ? "/" : path);
}

export function getPage(path) {
  return PAGES.find((p) => p.path === path);
}
