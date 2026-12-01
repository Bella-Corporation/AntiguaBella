/**
 * Public property content for the temporary marketing site.
 * Every statement here comes from the approved property record (v1.1).
 * Do not add rates, fees, features or services without management approval.
 */
export const CONTACT_EMAIL = "concierge@antiguabella.com";

export type Listing = {
  id: "bella" | "both" | "soleil";
  name: string;
  airbnbUrl: string;
  /** Booking links stay off until management releases each one. */
  linkActive: boolean;
  summary: string;
  facts: string[];
  occupancy: string;
  pool: string;
  image: { base: string; alt: string };
};

const villaFacts = [
  "3 bedrooms and 2 bathrooms",
  "1 king bed, 2 queen beds and 1 fold-out cot",
  "Single-story, with one kitchen and one living room",
];

const villaOccupancy = "Approved villa maximum: 8 overnight guests, excluding infants.";
const sharedPool = "The swimming pool is shared when the villas are rented separately.";

export const listings: Listing[] = [
  {
    id: "bella",
    name: "AntiguaBella",
    airbnbUrl: "https://www.airbnb.com/rooms/46730249",
    linkActive: false,
    summary: "One of two neighboring villas, booked on its own.",
    facts: villaFacts,
    occupancy: villaOccupancy,
    pool: sharedPool,
    image: { base: "/media/shared/pano-bella", alt: "Pool, umbrella and hillside view from the patio" },
  },
  {
    id: "soleil",
    name: "AntiguaSoleil",
    airbnbUrl: "https://www.airbnb.com/rooms/24248006",
    linkActive: false,
    summary: "One of two neighboring villas, booked on its own.",
    facts: villaFacts,
    occupancy: villaOccupancy,
    pool: sharedPool,
    image: { base: "/media/shared/pano-soleil", alt: "Lounge chairs beside the pool" },
  },
  {
    id: "both",
    name: "Both villas",
    airbnbUrl: "https://www.airbnb.com/rooms/50937614",
    linkActive: false,
    summary: "AntiguaBella and AntiguaSoleil, rented by the same party.",
    facts: [
      "6 bedrooms and 4 bathrooms in total",
      "2 king beds, 4 queen beds and 2 fold-out cots in total",
      "Two single-story villas, each with its own kitchen and living room",
    ],
    occupancy:
      "Approved maximum: 16 overnight guests, excluding infants, with no more than 8 in either villa.",
    pool: "When your party rents both villas, the pool is private to your party.",
    image: { base: "/media/shared/pano-both", alt: "Pergola and seating beside the pool, with the coast beyond" },
  },
];

export const occupancyNote =
  "Villa maximums are not Airbnb booking limits. Airbnb limits currently differ and may be lower. You can book only the number of guests that the Airbnb listing allows.";

export const indoor = [
  "Individually controlled mini-split air conditioning in every bedroom, the living room and the kitchen (not in bathrooms or laundry rooms)",
  "A main bedroom with a king bed and private en-suite bathroom",
  "Two more bedrooms, each with a queen bed; the second bathroom serves them and the shared living areas",
  "Showers in both bathrooms; there are no bathtubs",
  "Televisions, indoor fans and hot running water",
  "Wi-Fi, with no guarantee of speed or reliability",
  "Bed linens, bath towels and beach towels",
];

export const kitchenLaundry = [
  "Fully equipped kitchen with convection oven, four-burner stove, microwave, refrigerator, freezer, sink and coffee maker",
  "Cookware, plates, bowls and silverware",
  "No dishwasher",
  "Washing machine and clothes-drying line; no tumble dryer for guest use",
];

export const villaOutdoor = [
  "Outdoor dining table seating up to eight",
  "Bar-height table for two under an umbrella",
  "Two sun loungers and one outdoor couch",
  "Grill, outdoor fans and lighting",
  "Parking for one vehicle",
  "One kayak with two paddles and two life jackets",
];

export const sharedOutdoor = [
  "Swimming pool, 3 feet at the shallow end and 6 feet at the deep end, for villa guests only",
  "Backyard patio and outdoor entertaining area",
  "Gazebo with two couches, seating about six to eight people",
  "A swinging chair at the front",
  "Fruit garden with mango, pomegranate, soursop, papaya and other fruit, subject to season and availability",
];

export const stayTimes = "Check-in is 4:00 p.m. and checkout is 10:00 a.m., Antigua time.";
export const surveillance =
  "There is exterior security surveillance at the property. There are no cameras inside either villa.";
