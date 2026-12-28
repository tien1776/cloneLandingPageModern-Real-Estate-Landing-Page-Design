import type {
  Insight,
  PriceBandOption,
  Property,
  PropertyCategory,
  PropertyStatus,
  PropertyType,
  Testimonial,
} from "./types";

export const PROPERTY_TYPES = [
  "Apartments",
  "Villas",
  "Houses",
  "Penthouses",
] as const satisfies readonly PropertyType[];

export const PROPERTY_STATUSES = [
  "For Sale",
  "For Rent",
  "New Listing",
] as const satisfies readonly PropertyStatus[];

export const PRICE_BANDS: readonly PriceBandOption[] = [
  { value: "under-1m", label: "Under $1M", min: 0, max: 1_000_000 },
  { value: "1m-3m", label: "$1M – $3M", min: 1_000_000, max: 3_000_000 },
  { value: "3m-6m", label: "$3M – $6M", min: 3_000_000, max: 6_000_000 },
  { value: "6m-plus", label: "$6M+", min: 6_000_000, max: Number.POSITIVE_INFINITY },
];

export const PROPERTIES: Property[] = [
  {
    id: "ridgecrest-villa",
    slug: "ridgecrest-villa",
    name: "Ridgecrest Villa",
    tagline:
      "A glass-wrapped retreat with an infinity pool, sunlit terraces and seven acres of evergreen privacy.",
    location: "Aspen, Colorado",
    type: "Villas",
    status: "For Sale",
    price: "$4,850,000",
    priceValue: 4_850_000,
    priceUnit: "sale",
    beds: 5,
    baths: 6,
    area: 620,
    parking: 4,
    yearBuilt: 2022,
    image: "/images/property-ridgecrest.jpg",
    imageAlt:
      "White contemporary villa with a palm-lined pool and a sunlit terrace",
    description: [
      "Set against the foothills of Aspen, Ridgecrest Villa pairs clean horizontal lines with warm natural timber and walls of glass. Every principal room opens toward the pool terrace, where the view stretches across the valley.",
      "The main level is made for easy entertaining: a chef's kitchen flows into the dining room, while the living pavilion opens on two sides to the garden. Upstairs, the primary suite has its own terrace, dressing room and spa bath.",
    ],
    features: [
      "Infinity-edge heated pool",
      "Floor-to-ceiling glazing",
      "Chef's kitchen with butler's pantry",
      "Primary suite with private terrace",
      "Home cinema and wine room",
      "Four-car garage with EV charging",
    ],
  },
  {
    id: "the-linden-penthouse",
    slug: "the-linden-penthouse",
    name: "The Linden Penthouse",
    tagline:
      "A full-floor Tribeca penthouse where gallery-scale interiors meet a wrap-around skyline terrace.",
    location: "Manhattan, New York",
    type: "Penthouses",
    status: "New Listing",
    price: "$6,200,000",
    priceValue: 6_200_000,
    priceUnit: "sale",
    beds: 4,
    baths: 4.5,
    area: 410,
    parking: 2,
    yearBuilt: 2021,
    image: "/images/property-linden.jpg",
    imageAlt:
      "Open-plan penthouse living room with floor-to-ceiling glass and a warm timber wall",
    description: [
      "Perched above Tribeca, The Linden Penthouse is a study in calm urban luxury. A private elevator opens into a gallery-style foyer, then a 62-foot great room framed by walls of glass and a sculptural timber hearth.",
      "The bespoke kitchen is finished in honed stone and warm oak, with a separate catering pantry. The primary suite occupies its own wing and includes a dressing gallery, a freestanding soaking tub and direct access to the terrace.",
    ],
    features: [
      "Private keyed elevator entry",
      "62-foot great room with skyline views",
      "Wrap-around landscaped terrace",
      "Honed stone and oak chef's kitchen",
      "Primary wing with dressing gallery",
      "Full-service doorman building",
    ],
  },
  {
    id: "casa-marea",
    slug: "casa-marea",
    name: "Casa Marea",
    tagline:
      "A sculptural beachside residence with resort gardens, a lap pool and effortless indoor-outdoor flow.",
    location: "Malibu, California",
    type: "Villas",
    status: "For Sale",
    price: "$3,950,000",
    priceValue: 3_950_000,
    priceUnit: "sale",
    beds: 4,
    baths: 5,
    area: 385,
    parking: 3,
    yearBuilt: 2023,
    image: "/images/property-casa-marea.jpg",
    imageAlt:
      "Sculptural modern villa with blush and white volumes beside a long swimming pool",
    description: [
      "Casa Marea is designed around the rhythm of the coast. Layered terraces step down to a 16-metre pool, while broad sliding doors dissolve the line between the living room, the outdoor kitchen and the gardens.",
      "Materials were chosen to age beautifully in the salt air: lime-washed walls, honed limestone and oiled cedar. The primary suite opens to a private lawn, and a separate guest casita sits beside the olive grove.",
    ],
    features: [
      "16-metre heated lap pool",
      "Outdoor kitchen and dining pavilion",
      "Detached guest casita",
      "Olive grove and landscaped gardens",
      "Lime-washed walls and cedar screens",
      "Solar array with battery storage",
    ],
  },
  {
    id: "atelier-loft-12",
    slug: "atelier-loft-12",
    name: "Atelier Loft 12",
    tagline:
      "A light-filled creative loft with double-height windows, a sun lounge and a coveted Austin address.",
    location: "Austin, Texas",
    type: "Apartments",
    status: "For Rent",
    price: "$8,500",
    priceValue: 8_500,
    priceUnit: "month",
    beds: 2,
    baths: 2,
    area: 128,
    parking: 1,
    yearBuilt: 2019,
    image: "/images/property-atelier.jpg",
    imageAlt:
      "Sunlit loft living room with a gallery wall, wide timber floors and a leather sofa",
    description: [
      "A rare corner loft in one of Austin's most considered warehouse conversions. Double-height windows draw light deep into the plan, illuminating original timber floors and a generous open living space.",
      "The kitchen is anchored by a long stone island, and both bedrooms are quietly tucked away from the main living area. Residents enjoy a rooftop pool, a residents' lounge and direct access to the city's best coffee and galleries.",
    ],
    features: [
      "Double-height corner windows",
      "Residents' rooftop pool and lounge",
      "24-hour concierge",
      "Secure underground parking",
      "Pet-friendly building",
      "In-unit washer and dryer",
    ],
  },
  {
    id: "solstice-house",
    slug: "solstice-house",
    name: "Solstice House",
    tagline:
      "A crisp modern family home with generous lawns, a shaded terrace and thoughtful energy-efficient systems.",
    location: "Scottsdale, Arizona",
    type: "Houses",
    status: "New Listing",
    price: "$2,450,000",
    priceValue: 2_450_000,
    priceUnit: "sale",
    beds: 4,
    baths: 4,
    area: 340,
    parking: 2,
    yearBuilt: 2020,
    image: "/images/property-solstice.jpg",
    imageAlt:
      "Modern two-storey house with redwood cladding, white render and a landscaped lawn",
    description: [
      "Solstice House balances crisp architectural lines with a warm, family-friendly plan. Deep overhangs and a shaded courtyard keep the living spaces comfortable through every season.",
      "A light-filled kitchen and family room form the heart of the home, opening onto a covered dining terrace and level lawn. The primary suite and three further bedrooms are arranged for privacy, with a flexible studio above the garage.",
    ],
    features: [
      "Shaded courtyard and dining terrace",
      "Flexible studio above the garage",
      "Energy-efficient heat pump system",
      "Walk-in pantry and mudroom",
      "Level lawn and native planting",
      "Solar-ready roof design",
    ],
  },
  {
    id: "harborline-apartment",
    slug: "harborline-apartment",
    name: "Harborline Apartment",
    tagline:
      "A polished waterfront apartment with a resort-style pool, wide terraces and skyline views.",
    location: "Miami, Florida",
    type: "Apartments",
    status: "For Rent",
    price: "$12,000",
    priceValue: 12_000,
    priceUnit: "month",
    beds: 3,
    baths: 3,
    area: 165,
    parking: 2,
    yearBuilt: 2022,
    image: "/images/property-harborline.jpg",
    imageAlt:
      "Contemporary apartment dining area with floor-to-ceiling glass and a poolside terrace",
    description: [
      "Harborline is a corner residence designed for indoor-outdoor living. A wall of sliding glass opens the dining and living areas to a broad terrace overlooking the pool and the bay beyond.",
      "Interiors are calm and tactile, with a monochrome stone kitchen, an oak staircase and a media lounge that can become a third guest suite. The building offers a spa, fitness studio, marina access and 24-hour valet.",
    ],
    features: [
      "Private poolside terrace",
      "Chef's kitchen with wine fridge",
      "Residents' spa and fitness centre",
      "Marina berth available",
      "Smart home automation",
      "24-hour valet and security",
    ],
  },
  {
    id: "skyline-residence",
    slug: "skyline-residence",
    name: "Skyline Residence",
    tagline:
      "An elegant full-floor residence with arched windows, a fireplace and uninterrupted city views.",
    location: "Manhattan, New York",
    type: "Penthouses",
    status: "For Sale",
    price: "$8,900,000",
    priceValue: 8_900_000,
    priceUnit: "sale",
    beds: 5,
    baths: 6,
    area: 480,
    parking: 2,
    yearBuilt: 2018,
    image: "/images/property-skyline.jpg",
    imageAlt:
      "Grand penthouse living room with arched windows, a marble fireplace and soft white seating",
    description: [
      "A rare pre-war penthouse reimagined for modern living. Soaring ceilings, original arched windows and a carved stone fireplace give the great room a sense of occasion, while the layout remains relaxed and liveable.",
      "Five bedrooms include a private primary wing with two dressing rooms and a marble bath. A warm timber library, a separate media room and a chef's kitchen make this a home built for both grand entertaining and quiet weekends.",
    ],
    features: [
      "Original arched windows and stone fireplace",
      "Five bedroom suites",
      "Library and separate media room",
      "Marble primary bath with steam shower",
      "Private laundry and service entrance",
      "White-glove co-op with roof garden",
    ],
  },
  {
    id: "oak-and-glass-house",
    slug: "oak-and-glass-house",
    name: "Oak & Glass House",
    tagline:
      "A quietly confident architectural home wrapped around a mature oak, with a courtyard for slow evenings.",
    location: "Portland, Oregon",
    type: "Houses",
    status: "For Sale",
    price: "$1,780,000",
    priceValue: 1_780_000,
    priceUnit: "sale",
    beds: 3,
    baths: 3,
    area: 275,
    parking: 2,
    yearBuilt: 2021,
    image: "/images/property-oak-glass.jpg",
    imageAlt:
      "Modern cedar and glass house with a landscaped courtyard and mature trees",
    description: [
      "Oak & Glass House was designed around a single mature tree, visible from nearly every room. Cedar-clad volumes frame a sheltered courtyard, creating a home that feels both open and intensely private.",
      "Inside, a double-height living space is warmed by pale oak floors and a cast-concrete fireplace. The kitchen opens to the courtyard for summer dinners, while a quiet upper study looks out over the tree canopy.",
    ],
    features: [
      "Courtyard garden with mature oak",
      "Double-height living space",
      "Cast-concrete fireplace",
      "Upper-floor study with treetop views",
      "Radiant concrete floors",
      "Passive-house-informed insulation",
    ],
  },
  {
    id: "the-wren",
    slug: "the-wren",
    name: "The Wren",
    tagline:
      "A calm, beautifully proportioned apartment with a serene bedroom, built-in storage and a vibrant local scene.",
    location: "Austin, Texas",
    type: "Apartments",
    status: "For Rent",
    price: "$4,200",
    priceValue: 4_200,
    priceUnit: "month",
    beds: 1,
    baths: 1,
    area: 82,
    parking: 1,
    yearBuilt: 2020,
    image: "/images/property-wren.jpg",
    imageAlt:
      "Serene modern bedroom with soft grey linens, built-in storage and natural light",
    description: [
      "The Wren is a thoughtfully planned one-bedroom apartment that lives much larger than its footprint. A wall of built-in storage keeps the living space calm, and full-height doors open to a private balcony.",
      "The building sits on a tree-lined street in East Austin, a short walk from independent bakeries, galleries and the hike-and-bike trail. Residents share a landscaped courtyard and a sunlit co-working lounge.",
    ],
    features: [
      "Private balcony",
      "Wall of built-in storage",
      "Landscaped residents' courtyard",
      "Co-working lounge",
      "Pet-friendly community",
      "Secure bike storage",
    ],
  },
];

export const CATEGORIES: PropertyCategory[] = [
  {
    name: "Apartments",
    tagline: "City living, beautifully considered",
    image: "/images/category-apartments.jpg",
    imageAlt:
      "Contemporary apartment entrance with timber panels and a dark faceted facade",
  },
  {
    name: "Villas",
    tagline: "Space to unwind, indoors and out",
    image: "/images/category-villas.jpg",
    imageAlt: "White modern villa with a turquoise pool under a blue sky",
  },
  {
    name: "Houses",
    tagline: "A place that grows with you",
    image: "/images/category-houses.jpg",
    imageAlt: "Modern cedar and glass house framed by a mature tree and garden",
  },
  {
    name: "Penthouses",
    tagline: "The city, from a higher perspective",
    image: "/images/category-penthouses.jpg",
    imageAlt:
      "Modern penthouse interior with a glass staircase and poolside terrace views",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "sarah-mitchell",
    name: "Sarah Mitchell",
    role: "Homeowner",
    location: "Aspen, Colorado",
    rating: 5,
    quote:
      "Livly did not just find us a house — they understood how we wanted to live. Every home they showed us felt considered, and the one we chose still feels like it was made for our family.",
    image: "/images/avatar-sarah.jpg",
  },
  {
    id: "daniel-rivera",
    name: "Daniel Rivera",
    role: "Property Investor",
    location: "Austin, Texas",
    rating: 5,
    quote:
      "The market guidance was candid, precise and completely free of pressure. I bought my first rental property through Livly, and they are now the first call I make on every acquisition.",
    image: "/images/avatar-daniel.jpg",
  },
  {
    id: "emily-chen",
    name: "Emily Chen",
    role: "First-time Buyer",
    location: "Portland, Oregon",
    rating: 5,
    quote:
      "As a first-time buyer I had a hundred questions. My advisor answered every one, explained the mortgage options in plain language, and made a process that felt overwhelming genuinely enjoyable.",
    image: "/images/avatar-emily.jpg",
  },
  {
    id: "james-thompson",
    name: "James Thompson",
    role: "Relocating Client",
    location: "Miami, Florida",
    rating: 5,
    quote:
      "We arrived with two suitcases and a shortlist of neighborhoods. Within a week we had seen five exceptional homes and a clear plan. Livly made a cross-country move feel remarkably simple.",
    image: "/images/avatar-james.jpg",
  },
];

export const INSIGHTS: Insight[] = [
  {
    slug: "buying-your-first-home-with-confidence",
    title: "The 2026 Guide to Buying Your First Home With Confidence",
    category: "Buying Guide",
    date: "2026-11-18",
    dateLabel: "Nov 18, 2026",
    readTime: "6 min read",
    image: "/images/insight-buying.jpg",
    imageAlt:
      "Bright, neutral living room with large windows and soft natural light",
    excerpt:
      "From deposit to closing day: a clear, unhurried roadmap for making your first purchase feel like a confident decision.",
    paragraphs: [
      "Buying a first home is less about predicting the market and more about understanding your own timeline. Before you look at a single listing, get clear on three numbers: the deposit you can comfortably commit, the monthly payment that leaves room for real life, and the length of time you expect to stay. Those figures give you a point of view — and a point of view is the best defense against pressure.",
      "Next, assemble your team early. A mortgage advisor can confirm your borrowing range, a solicitor can flag anything unusual in a title, and an experienced buyer's agent can tell you how a particular street has performed over the last decade. The right team will slow you down at exactly the right moments, then help you move decisively when the right home appears.",
      "When you do find the one, resist the urge to treat the survey as a formality. Budget for a full structural report, read it carefully, and ask for clear answers. A good negotiation is not about squeezing the last thousand from the price; it is about reaching a fair number with complete information on both sides.",
      "Finally, protect your calm. In a competitive market it is easy to confuse urgency with certainty. The right home should answer more questions than it raises. If you have prepared well, you can walk away from the wrong property without regret — and that is the real confidence that gets you to the right one.",
    ],
    quote:
      "The best first home is not the most impressive one you can afford. It is the one that still fits your life in five years.",
  },
  {
    slug: "the-quiet-luxury-reset-in-coastal-living",
    title: "The Quiet Luxury Reset in Coastal Living",
    category: "Design & Living",
    date: "2026-11-04",
    dateLabel: "Nov 4, 2026",
    readTime: "5 min read",
    image: "/images/insight-coastal.jpg",
    imageAlt:
      "White coastal villa with a curved swimming pool, palms and a bright blue sky",
    excerpt:
      "Coastal homes are trading spectacle for restraint. Here is what buyers are looking for now — and why calm is the new status symbol.",
    paragraphs: [
      "For years, the coastal dream was loud: walls of glass, dramatic water features, rooms designed to impress from a drone's-eye view. The new wave of coastal architecture is quieter. Think lime-washed walls, deep verandas, timber that has been left to weather, and a palette drawn directly from the dunes and sea grape.",
      "The shift is partly aesthetic and partly practical. Homeowners want spaces that feel restorative in every season, not just on a sunny weekend. Shaded outdoor rooms, cross-ventilation, natural fabrics and a shorter walk to the water are replacing oversized interiors and rarely-used formal spaces.",
      "Buyers are also paying closer attention to resilience. Elevated living zones, salt-tolerant planting, rainwater capture and passive cooling are no longer niche features — they are part of how a truly premium coastal home performs. The best examples make these systems invisible, so all you notice is the breeze and the light.",
      "The result is a new kind of luxury: one measured in ease rather than excess. A house that asks little of you, ages gracefully and makes the coastline itself the main event will always be the more valuable address.",
    ],
    quote:
      "The most desirable coastal homes no longer compete with the view. They frame it, then get out of the way.",
  },
  {
    slug: "why-walkable-neighborhoods-are-outperforming",
    title: "Why Walkable Neighborhoods Are Outperforming the Market",
    category: "Market Insights",
    date: "2026-10-22",
    dateLabel: "Oct 22, 2026",
    readTime: "4 min read",
    image: "/images/insight-market.jpg",
    imageAlt:
      "Downtown city street framed by tall modern towers and crossing traffic",
    excerpt:
      "Across major metros, proximity to daily life is quietly becoming one of the strongest predictors of long-term value.",
    paragraphs: [
      "When we review price growth across the neighborhoods where Livly operates, one pattern keeps appearing: homes within a ten-minute walk of a genuine mix of daily needs hold their value more consistently than almost any other category. Cafes, grocers, parks, schools and transit matter more than extra floor area.",
      "This is partly a story about time. As commutes lengthen and remote work settles into a hybrid rhythm, buyers place a premium on errands that can be done on foot and evenings that do not require a car. A walkable street effectively adds hours back to the week — and buyers are willing to pay for that.",
      "It is also a story about supply. Walkable neighborhoods are finite by design. You can build new homes on the edge of a city, but you cannot easily manufacture a main street with character, mature trees and independent shops. That scarcity supports resilience, even when the wider market cools.",
      "For buyers, the lesson is practical: look beyond the floor plan and study the five-minute walk. A slightly smaller home in a neighborhood that works every day will often outperform a larger one that simply looks good on paper.",
    ],
    quote:
      "Walkability is not a lifestyle trend. It is a form of location value that compounds every year you own the home.",
  },
];

export const LOCATIONS: string[] = Array.from(
  new Set(PROPERTIES.map((property) => property.location)),
).sort((a, b) => a.localeCompare(b));

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((property) => property.slug === slug);
}

export function getInsightBySlug(slug: string): Insight | undefined {
  return INSIGHTS.find((insight) => insight.slug === slug);
}

export function formatPropertyPrice(
  property: Pick<Property, "price" | "priceUnit">,
): string {
  return property.priceUnit === "month"
    ? `${property.price}/mo`
    : property.price;
}
