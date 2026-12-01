import type { BaseListing } from "@/types/index";

import {
  antiguaBellaFeatured,
  antiguaBellaGallery,
} from "@/data/antiguabellaMedia";
import {
  antiguaSoleilCard,
  antiguaSoleilGallery,
} from "@/data/antiguasoleilMedia";

import expCooking from "@/assets/exp-cooking.jpg";
import expSnorkel from "@/assets/exp-snorkel.jpg";

import expBoat from "@/assets/exp-boat.jpg";

export const listings: BaseListing[] = [
  {
    id: "AntiguaBella",
    slug: "antiguabella",
    type: "villa",
    title: "AntiguaBella",
    subtitle: "Single-story villa near Jolly Harbour",
    shortDescription:
      "A three-bedroom, two-bathroom villa in Jennings New Extension, just outside Jolly Harbour, Antigua.",
    description:
      "AntiguaBella is a single-story vacation villa in Jennings New Extension, just outside Jolly Harbour (not within it), with three bedrooms, two bathrooms, one kitchen and one living room. The main bedroom has a king bed and private en-suite bathroom, and the other two bedrooms each have a queen bed. The villa also has a fold-out cot. You can inquire about AntiguaBella on its own or together with its neighbor, AntiguaSoleil. The swimming pool is shared when the villas are rented separately, and private to your party when you rent both. Both villas share a backyard patio and entertaining area, a gazebo, a swinging chair at the front and a fruit garden (fruit is seasonal). Villa maximum: 8 overnight guests, excluding infants. Airbnb booking limits currently differ and may be lower.",
    location: "Jennings New Extension, just outside Jolly Harbour, Antigua",
    price: 0, // no approved public rate; not displayed
    currency: "USD",
    images: antiguaBellaGallery.map((photo) => photo.src),
    featuredImage: antiguaBellaFeatured.src,
    tags: ["swimming pool", "kayak", "outdoor dining"],
    category: "Villas",
    maxGuests: 8,
    bedrooms: 3,
    bathrooms: 2,
    amenities: [
      "Shared pool (private when you rent both villas)",
      "A/C in bedrooms, living room and kitchen",
      "Wi-Fi (speed and reliability not guaranteed)",
      "Televisions, indoor fans and hot water",
      "Bed linens, bath and beach towels",
      "Kitchen with oven, four-burner stove and microwave",
      "Refrigerator, freezer, sink and coffee maker",
      "Cookware, plates, bowls and silverware",
      "No dishwasher",
      "Washing machine and drying line (no guest dryer)",
      "Showers in both bathrooms (no bathtubs)",
      "Outdoor dining table for up to 8",
      "Bar table for 2 under an umbrella",
      "2 sun loungers and 1 outdoor couch",
      "Grill, outdoor fans and lighting",
      "Parking for 1 vehicle",
      "1 kayak, 2 paddles and 2 life jackets",
    ],
    availabilityStatus: "available",
    featured: true,
  },
  {
    id: "AntiguaSoleil",
    slug: "antiguasoleil",
    type: "villa",
    title: "AntiguaSoleil",
    subtitle: "Single-story villa near Jolly Harbour",
    shortDescription:
      "A three-bedroom, two-bathroom villa in Jennings New Extension, just outside Jolly Harbour, Antigua.",
    description:
      "AntiguaSoleil is a single-story vacation villa in Jennings New Extension, just outside Jolly Harbour (not within it), with three bedrooms, two bathrooms, one kitchen and one living room. The main bedroom has a king bed and private en-suite bathroom, and the other two bedrooms each have a queen bed. The villa also has a fold-out cot. You can inquire about AntiguaSoleil on its own or together with its neighbor, AntiguaBella. The swimming pool is shared when the villas are rented separately, and private to your party when you rent both. Both villas share a backyard patio and entertaining area, a gazebo, a swinging chair at the front and a fruit garden (fruit is seasonal). Villa maximum: 8 overnight guests, excluding infants. Airbnb booking limits currently differ and may be lower.",
    location: "Jennings New Extension, just outside Jolly Harbour, Antigua",
    price: 0, // no approved public rate; not displayed
    currency: "USD",
    images: antiguaSoleilGallery.map((photo) => photo.src),
    featuredImage: antiguaSoleilCard.src,
    tags: ["swimming pool", "kayak", "outdoor dining"],
    category: "Villas",
    maxGuests: 8,
    bedrooms: 3,
    bathrooms: 2,
    amenities: [
      "Shared pool (private when you rent both villas)",
      "A/C in bedrooms, living room and kitchen",
      "Wi-Fi (speed and reliability not guaranteed)",
      "Televisions, indoor fans and hot water",
      "Bed linens, bath and beach towels",
      "Kitchen with oven, four-burner stove and microwave",
      "Refrigerator, freezer, sink and coffee maker",
      "Cookware, plates, bowls and silverware",
      "No dishwasher",
      "Washing machine and drying line (no guest dryer)",
      "Showers in both bathrooms (no bathtubs)",
      "Outdoor dining table for up to 8",
      "Bar table for 2 under an umbrella",
      "2 sun loungers and 1 outdoor couch",
      "Grill, outdoor fans and lighting",
      "Parking for 1 vehicle",
      "1 kayak, 2 paddles and 2 life jackets",
    ],
    availabilityStatus: "limited",
    featured: false,
  },
  {
    id: "culinary_journeys",
    slug: "culinary-journeys",
    type: "experience",
    title: "Culinary Journeys",
    subtitle: "Island flavors, chef-led",
    shortDescription:
      "Chef-guided cooking with local ingredients, tastings, and unforgettable Antiguan warmth.",
    description:
      "Experience island flavors through a chef-led session focused on fresh local ingredients. From preparation to tasting, the journey is designed to be personal, guided, and delicious—where each course reflects Antigua’s character and each moment feels unhurried and luxurious.",
    location: "St. John's, Antigua",
    price: 450,
    currency: "USD",
    images: [expCooking],
    featuredImage: expCooking,
    tags: ["chef-led", "local ingredients", "tasting experience", "island cuisine"],
    category: "Culinary",
    maxGuests: 6,
    amenities: ["Chef-guided preparation", "Farm-to-table ingredients", "Guided tasting"],
    availabilityStatus: "available",
    featured: false,
  },
  {
    id: "ocean_reef",
    slug: "ocean-and-reef",
    type: "experience",
    title: "Ocean & Reef",
    subtitle: "Caribbean waters, explored",
    shortDescription:
      "Guided coral reef exploration with professional divers and bright, clear-water moments.",
    description:
      "Step into the Caribbean and explore the reef with professional divers. This guided session is crafted for wonder—discover coral habitats, enjoy calm coaching, and take in the vivid clarity of Antigua’s waters from start to finish.",
    location: "Antigua Offshore Waters",
    price: 320,
    currency: "USD",
    images: [expSnorkel],
    tags: ["reef exploration", "professional divers", "snorkel", "caribbean waters"],
    category: "Water Adventures",
    maxGuests: 8,
    amenities: ["Reef exploration", "Professional diver guidance", "Caribbean water immersion"],
    availabilityStatus: "limited",
    featured: true,
  },
  {
    id: "coastline_private_day",
    slug: "private-coastline-day-charter",
    type: "charter",
    title: "Private Coastline Day Charter",
    subtitle: "Unhurried hours on your own horizon",
    shortDescription:
      "A fully private day on the water—concierge-tailored route with swim stops and secluded coves.",
    description:
      "Enjoy a fully private day on the water tailored by our concierge. Drift along Antigua’s most beautiful coves, pause for swims in clear shallows, and anchor where the island feels entirely your own. Every detail is handled, leaving you to savor the rhythm of the sea.",
    location: "North Sound, Antigua",
    price: 2800,
    currency: "USD",
    images: [expBoat],
    featuredImage: expBoat,
    tags: ["private vessel", "concierge curated", "swim stops", "secluded coves"],
    category: "Charters",
    maxGuests: 8,
    amenities: ["Private vessel & crew", "Concierge-curated route", "Swim stops", "Secluded coves"],
    availabilityStatus: "available",
    featured: false,
  },
];

