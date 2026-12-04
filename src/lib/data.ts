import { photos } from "./images";

export const site = {
  name: "Haven Row Realty",
  tagline: "Homes for first-time buyers and growing families",
  phone: "(555) 214-7700",
  phoneHref: "tel:+15552147700",
  email: "hello@havenrowrealty.com",
  address: "214 Linden Avenue, Suite 3",
  cityLine: "Haven Row, ST 30214",
  hours: "Mon–Sat, 9am–7pm · Sundays by appointment",
};

export type HomeType = "Single-family" | "Townhome" | "Condo";

export type Listing = {
  slug: string;
  address: string;
  neighborhood: string; // neighborhood slug
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: HomeType;
  yearBuilt: number;
  lot: string;
  hoa: number; // monthly
  tag?: string;
  images: string[];
  summary: string;
  description: string;
  features: string[];
  familyNotes: string[];
};

export type Neighborhood = {
  slug: string;
  name: string;
  vibe: string;
  image: string;
  gallery: string[];
  medianPrice: number;
  commute: string;
  schools: string;
  walk: string;
  bestFor: string[];
  intro: string;
  highlights: { title: string; body: string }[];
  spots: { name: string; kind: string }[];
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "maple-hollow",
    name: "Maple Hollow",
    vibe: "Porches, sidewalks and a Saturday farmers market",
    image: photos.treeStreet,
    gallery: [photos.treeStreet, photos.sunlitPark, photos.greyPorch],
    medianPrice: 412000,
    commute: "22 min to downtown",
    schools: "Rated 8/10 elementary, walkable",
    walk: "Very walkable",
    bestFor: ["Young kids", "Walk-to-school", "Community events"],
    intro:
      "Maple Hollow was built in the 1950s for returning families, and it still feels that way. Mature trees shade most streets, the elementary school sits in the middle of the neighborhood, and the farmers market on Linden Green runs every Saturday from April to November.",
    highlights: [
      { title: "Schools within walking distance", body: "Maple Hollow Elementary is a 10-minute walk from most homes, with a crossing guard on Elm and 4th." },
      { title: "Starter homes with room to grow", body: "Most homes are 3-bed ranches and cape cods on quarter-acre lots, so adding a bedroom or a deck later is realistic." },
      { title: "Neighbors who stay", body: "Average ownership runs about 11 years. Block parties and a porch-light Halloween are local traditions." },
    ],
    spots: [
      { name: "Linden Green Farmers Market", kind: "Market" },
      { name: "Hollow Creek Trail", kind: "Trail" },
      { name: "Little Fern Library", kind: "Library" },
      { name: "Juniper & Co. Bakery", kind: "Café" },
    ],
  },
  {
    slug: "cedar-row",
    name: "Cedar Row",
    vibe: "Brick townhomes close to everything",
    image: photos.brickStreet,
    gallery: [photos.brickStreet, photos.mainStreet, photos.storefront],
    medianPrice: 339000,
    commute: "12 min to downtown",
    schools: "Magnet middle school nearby",
    walk: "Walker's paradise",
    bestFor: ["First home", "Car-light living", "Young couples"],
    intro:
      "Cedar Row is where many of our first-time buyers start. The townhomes are low-maintenance, the light-rail stop is a short walk away, and Main Street has coffee, a hardware store and a pediatric clinic within four blocks.",
    highlights: [
      { title: "The lowest entry price we see", body: "Two-bedroom townhomes regularly list under $340k, often with HOA covering exterior upkeep and snow removal." },
      { title: "Transit at your door", body: "The Cedar Row light-rail stop reaches downtown in 12 minutes, which can save a household a second car payment." },
      { title: "Easy to rent later", body: "Strong rental demand means a Cedar Row townhome can become an income property when you move up." },
    ],
    spots: [
      { name: "Main Street Market Hall", kind: "Food hall" },
      { name: "Cedar Row Station", kind: "Light rail" },
      { name: "Kindred Pediatrics", kind: "Clinic" },
      { name: "Ash & Ember Coffee", kind: "Café" },
    ],
  },
  {
    slug: "brookside-commons",
    name: "Brookside Commons",
    vibe: "Newer builds, cul-de-sacs and a community pool",
    image: photos.aerialSuburb,
    gallery: [photos.aerialSuburb, photos.courtPlayground, photos.suburbanGarage],
    medianPrice: 489000,
    commute: "30 min to downtown",
    schools: "Rated 9/10 elementary & middle",
    walk: "Car-dependent, bike-friendly",
    bestFor: ["Growing families", "Yards", "Top-rated schools"],
    intro:
      "Brookside Commons was built between 2008 and 2019, so homes come with open floor plans, two-car garages and fenced backyards. The HOA runs a pool, two playgrounds and a summer movie night on the green.",
    highlights: [
      { title: "Some of the region's best-rated schools", body: "Brookside Elementary and Ridgeview Middle both rate 9/10, and buses stop inside the neighborhood." },
      { title: "Move-in ready", body: "Most homes are under 15 years old, so you are less likely to face a new roof or HVAC in your first five years." },
      { title: "Built for kids", body: "Cul-de-sacs, a splash pad, sports courts and a 2-mile paved loop for bikes and strollers." },
    ],
    spots: [
      { name: "Brookside Pool & Splash Pad", kind: "Amenity" },
      { name: "Commons Loop Trail", kind: "Trail" },
      { name: "Ridgeview Sports Park", kind: "Park" },
      { name: "Harvest Table Grocery", kind: "Grocery" },
    ],
  },
  {
    slug: "linden-park",
    name: "Linden Park",
    vibe: "Big trees, bigger lots, quiet streets",
    image: photos.greenStreet,
    gallery: [photos.greenStreet, photos.picnic, photos.twoHousesStreet],
    medianPrice: 528000,
    commute: "26 min to downtown",
    schools: "Rated 8/10, strong arts program",
    walk: "Somewhat walkable",
    bestFor: ["Second home", "Space to spread out", "Dog owners"],
    intro:
      "Linden Park is the neighborhood families move to when the starter home gets tight. Lots average a third of an acre, the 40-acre park has a dog run and a sledding hill, and many homes have finished basements.",
    highlights: [
      { title: "Room for a bigger family", body: "Four-bedroom colonials with finished basements are the norm, and most lots have space for a play set and a garden." },
      { title: "A 40-acre backyard", body: "Linden Park itself has ball fields, a dog run, a sledding hill and a pond that freezes most winters." },
      { title: "Steady values", body: "Prices here have historically held up well during slower markets, which matters if this is your long-term home." },
    ],
    spots: [
      { name: "Linden Park & Dog Run", kind: "Park" },
      { name: "Fieldstone Arts Center", kind: "Arts" },
      { name: "The Corner Creamery", kind: "Ice cream" },
      { name: "Linden Branch Library", kind: "Library" },
    ],
  },
  {
    slug: "ashford-heights",
    name: "Ashford Heights",
    vibe: "Character homes on a hill above the river",
    image: photos.twoHousesStreet,
    gallery: [photos.twoHousesStreet, photos.parkedStreet, photos.tudor],
    medianPrice: 465000,
    commute: "18 min to downtown",
    schools: "Rated 7/10, dual-language option",
    walk: "Walkable",
    bestFor: ["Character homes", "Remote workers", "Views"],
    intro:
      "Ashford Heights is full of 1920s tudors and craftsman bungalows with original woodwork. Streets are steep in places and the views of the river valley are the reward. It suits buyers who want charm and are open to a few updates.",
    highlights: [
      { title: "Homes with history", body: "Built-ins, fireplaces and leaded-glass windows are common. We bring an inspector who knows older homes." },
      { title: "Dual-language elementary", body: "Ashford Elementary offers a Spanish-English immersion track starting in kindergarten." },
      { title: "Renovation upside", body: "Homes needing cosmetic updates can list 10–15% below updated ones, which can work with a renovation loan." },
    ],
    spots: [
      { name: "Overlook Park", kind: "Park" },
      { name: "Heights Hardware", kind: "Shop" },
      { name: "Riverbank Bike Path", kind: "Trail" },
      { name: "Marigold Diner", kind: "Restaurant" },
    ],
  },
  {
    slug: "riverbend",
    name: "Riverbend",
    vibe: "Affordable, up-and-coming and close to the water",
    image: photos.parkedStreet,
    gallery: [photos.parkedStreet, photos.sunlitPark, photos.ranch],
    medianPrice: 298000,
    commute: "20 min to downtown",
    schools: "Rated 6/10, new STEM academy",
    walk: "Walkable",
    bestFor: ["Tight budgets", "Down payment assistance", "Investment"],
    intro:
      "Riverbend has the region's most affordable single-family homes and qualifies for several down payment assistance programs. A new riverfront park and a STEM academy opened recently, and buyers have noticed.",
    highlights: [
      { title: "Down payment help applies here", body: "Much of Riverbend sits in a targeted area, so eligible buyers may qualify for up to $15,000 in assistance." },
      { title: "A single-family home under $300k", body: "Three-bedroom ranches still list below the median price of a Cedar Row townhome." },
      { title: "Investment on the way", body: "The riverfront park, the STEM academy and a new grocery store opened within the last two years." },
    ],
    spots: [
      { name: "Riverbend Waterfront Park", kind: "Park" },
      { name: "Northside STEM Academy", kind: "School" },
      { name: "Bend Street Grocery", kind: "Grocery" },
      { name: "Paddle House Kayak Rental", kind: "Outdoors" },
    ],
  },
];

export const listings: Listing[] = [
  {
    slug: "418-elm-street",
    address: "418 Elm Street",
    neighborhood: "maple-hollow",
    price: 399000,
    beds: 3,
    baths: 2,
    sqft: 1640,
    type: "Single-family",
    yearBuilt: 1956,
    lot: "0.24 acres",
    hoa: 0,
    tag: "Open house Sat",
    images: [photos.whitePorchHouse, photos.livingWhite, photos.kitchenWhite, photos.bedroomSunlit],
    summary: "Updated ranch a 6-minute walk from Maple Hollow Elementary.",
    description:
      "A white-brick ranch with a deep front porch, refinished oak floors and a kitchen that was opened to the dining room in 2022. The fenced backyard backs onto the Hollow Creek trail, and the school is a short walk down Elm.",
    features: ["Renovated kitchen (2022)", "Refinished hardwood floors", "Fenced backyard", "New roof (2020)", "Detached one-car garage"],
    familyNotes: ["6-minute walk to Maple Hollow Elementary", "Backs onto Hollow Creek Trail", "Quiet dead-end street"],
  },
  {
    slug: "27-cedar-row-unit-b",
    address: "27 Cedar Row, Unit B",
    neighborhood: "cedar-row",
    price: 329000,
    beds: 2,
    baths: 2.5,
    sqft: 1280,
    type: "Townhome",
    yearBuilt: 2015,
    lot: "Shared",
    hoa: 185,
    tag: "New",
    images: [photos.modernWhite, photos.livingLargeWindow, photos.kitchenIsland, photos.bedroomWindow],
    summary: "Turn-key townhome three blocks from the light rail.",
    description:
      "Two primary suites, a quartz-island kitchen and a private patio make this one of the best-value townhomes on Cedar Row. The HOA covers exterior maintenance, landscaping and snow removal, so weekends stay free.",
    features: ["Two en-suite bedrooms", "Quartz kitchen island", "Private patio", "Attached garage", "HOA covers exterior upkeep"],
    familyNotes: ["3 blocks to Cedar Row Station", "4 blocks to Kindred Pediatrics", "Low-maintenance living"],
  },
  {
    slug: "9-willow-court",
    address: "9 Willow Court",
    neighborhood: "brookside-commons",
    price: 515000,
    beds: 4,
    baths: 3,
    sqft: 2480,
    type: "Single-family",
    yearBuilt: 2014,
    lot: "0.31 acres",
    hoa: 65,
    tag: "Price improved",
    images: [photos.twoStoryPorch, photos.livingWindows, photos.kitchenDining, photos.bedroomCozy],
    summary: "Cul-de-sac colonial with a fenced yard and a bonus room.",
    description:
      "Four bedrooms upstairs plus a bonus room over the garage that works as a playroom or home office. The kitchen opens to the family room, and the fenced yard sits at the end of a quiet cul-de-sac near the pool.",
    features: ["Bonus room over garage", "Open kitchen and family room", "Fenced backyard", "Two-car garage", "Community pool access"],
    familyNotes: ["Rated 9/10 elementary and middle", "Bus stop at the cul-de-sac", "2 min walk to the splash pad"],
  },
  {
    slug: "1102-overlook-drive",
    address: "1102 Overlook Drive",
    neighborhood: "ashford-heights",
    price: 472000,
    beds: 3,
    baths: 2,
    sqft: 1920,
    type: "Single-family",
    yearBuilt: 1928,
    lot: "0.19 acres",
    hoa: 0,
    images: [photos.tudor, photos.livingFireplace, photos.kitchenGreen, photos.bedroomSunlit],
    summary: "1928 tudor with original woodwork and river-valley views.",
    description:
      "Arched doorways, a wood-burning fireplace and leaded-glass windows survived nearly a century in this tudor. The kitchen was updated in 2019 with sage cabinets, and the back deck looks out over the river valley.",
    features: ["Wood-burning fireplace", "Original built-ins", "Updated kitchen (2019)", "Back deck with valley views", "Finished attic office"],
    familyNotes: ["Dual-language elementary", "Steps from Overlook Park", "Walk to Heights Hardware and the diner"],
  },
  {
    slug: "56-bend-street",
    address: "56 Bend Street",
    neighborhood: "riverbend",
    price: 289000,
    beds: 3,
    baths: 1.5,
    sqft: 1360,
    type: "Single-family",
    yearBuilt: 1962,
    lot: "0.21 acres",
    hoa: 0,
    tag: "DPA eligible",
    images: [photos.ranch, photos.chaiseWindow, photos.kitchenWhite, photos.bedroomWindow],
    summary: "Three-bedroom ranch eligible for down payment assistance.",
    description:
      "A tidy ranch with a new furnace, a large flat backyard and a carport. It sits inside a targeted area for down payment assistance, which can bring the cash needed at closing well below a typical 3–5% down.",
    features: ["New furnace (2023)", "Large flat backyard", "Covered carport", "Eat-in kitchen", "Laundry room"],
    familyNotes: ["Eligible for down payment assistance", "8 min walk to Waterfront Park", "Near the new STEM academy"],
  },
  {
    slug: "3-linden-park-lane",
    address: "3 Linden Park Lane",
    neighborhood: "linden-park",
    price: 585000,
    beds: 4,
    baths: 3.5,
    sqft: 2860,
    type: "Single-family",
    yearBuilt: 1994,
    lot: "0.38 acres",
    hoa: 0,
    tag: "Open house Sun",
    images: [photos.manicured, photos.livingFireplace, photos.kitchenIsland, photos.bedroomCozy],
    summary: "Four-bedroom colonial with a finished basement across from the park.",
    description:
      "Built for a family that keeps growing: four bedrooms upstairs, a finished basement with a guest room and a play area, and a third of an acre facing Linden Park. The mudroom off the garage was added in 2021.",
    features: ["Finished basement with guest room", "Mudroom with built-in lockers", "Gas fireplace", "Two-car garage", "Irrigation system"],
    familyNotes: ["Across the street from Linden Park", "Arts-focused elementary", "Dog run 3 minutes away"],
  },
  {
    slug: "740-juniper-way",
    address: "740 Juniper Way",
    neighborhood: "maple-hollow",
    price: 436000,
    beds: 3,
    baths: 2.5,
    sqft: 1780,
    type: "Single-family",
    yearBuilt: 1961,
    lot: "0.26 acres",
    hoa: 0,
    images: [photos.blueShutters, photos.livingWhite, photos.kitchenDining, photos.bedroomSunlit],
    summary: "Blue colonial with a new primary bath and a big side yard.",
    description:
      "A two-story colonial with black shutters, a primary bath renovated in 2023 and a side yard big enough for a garden and a trampoline. The farmers market is a four-minute walk.",
    features: ["Renovated primary bath (2023)", "Big side yard", "Screened back porch", "Updated electrical", "Walk-up attic storage"],
    familyNotes: ["4 min walk to the Saturday market", "Elementary school 9 min on foot", "Sidewalks on both sides"],
  },
  {
    slug: "15-commons-circle",
    address: "15 Commons Circle",
    neighborhood: "brookside-commons",
    price: 468000,
    beds: 4,
    baths: 2.5,
    sqft: 2210,
    type: "Single-family",
    yearBuilt: 2011,
    lot: "0.22 acres",
    hoa: 65,
    images: [photos.suburbanGarage, photos.livingLargeWindow, photos.kitchenIsland, photos.bedroomWindow],
    summary: "Move-in ready four-bed steps from the Commons Loop.",
    description:
      "Fresh paint, new carpet upstairs and a kitchen with a walk-in pantry. The backyard opens directly onto the Commons Loop trail, so bikes and strollers go straight from the gate.",
    features: ["Walk-in pantry", "New carpet upstairs (2024)", "Gate to Commons Loop trail", "Two-car garage", "Smart thermostat"],
    familyNotes: ["Rated 9/10 schools", "Trail access from the backyard", "Close to Ridgeview Sports Park"],
  },
  {
    slug: "88-station-mews",
    address: "88 Station Mews",
    neighborhood: "cedar-row",
    price: 352000,
    beds: 3,
    baths: 2.5,
    sqft: 1510,
    type: "Townhome",
    yearBuilt: 2018,
    lot: "Shared",
    hoa: 210,
    images: [photos.modernTwoStory, photos.livingWindows, photos.kitchenGreen, photos.bedroomCozy],
    summary: "Three-bed end-unit townhome with a rooftop deck.",
    description:
      "An end unit means windows on three sides and extra light all day. The rooftop deck has skyline views, the third bedroom works as a nursery, and the station is a five-minute walk.",
    features: ["End unit with extra windows", "Rooftop deck", "Two-car tandem garage", "Gas range", "Built-in desk nook"],
    familyNotes: ["5 min walk to the light rail", "Third bedroom suits a nursery", "Main Street dining nearby"],
  },
  {
    slug: "204-orchard-lane",
    address: "204 Orchard Lane",
    neighborhood: "riverbend",
    price: 318000,
    beds: 3,
    baths: 2,
    sqft: 1520,
    type: "Single-family",
    yearBuilt: 1972,
    lot: "0.25 acres",
    hoa: 0,
    tag: "New",
    images: [photos.orangeHouse, photos.chaiseWindow, photos.kitchenDining, photos.bedroomSunlit],
    summary: "Bright split-level with a new deck near the riverfront park.",
    description:
      "A cheerful split-level with a new composite deck, two full baths and a lower-level family room that suits movie nights. Down payment assistance may apply.",
    features: ["New composite deck", "Lower-level family room", "Two full baths", "Updated windows", "Storage shed"],
    familyNotes: ["May qualify for down payment assistance", "6 min drive to the STEM academy", "Big backyard"],
  },
  {
    slug: "61-hearth-road",
    address: "61 Hearth Road",
    neighborhood: "linden-park",
    price: 549000,
    beds: 4,
    baths: 3,
    sqft: 2640,
    type: "Single-family",
    yearBuilt: 1998,
    lot: "0.34 acres",
    hoa: 0,
    images: [photos.greyPorch, photos.livingFireplace, photos.kitchenWhite, photos.bedroomCozy],
    summary: "Wraparound porch, first-floor guest suite and a big flat yard.",
    description:
      "A grey farmhouse-style home with a wraparound porch and a first-floor bedroom suite, which works well for visiting grandparents or a live-in caregiver. The yard is flat and fully fenced.",
    features: ["First-floor guest suite", "Wraparound porch", "Fully fenced flat yard", "Butler's pantry", "Two-car garage"],
    familyNotes: ["Guest suite for grandparents", "Walk to Linden Park", "Arts-focused elementary"],
  },
  {
    slug: "12-ridge-crest",
    address: "12 Ridge Crest",
    neighborhood: "ashford-heights",
    price: 449000,
    beds: 3,
    baths: 2,
    sqft: 1740,
    type: "Single-family",
    yearBuilt: 1931,
    lot: "0.17 acres",
    hoa: 0,
    images: [photos.craftsman, photos.livingWhite, photos.kitchenGreen, photos.bedroomWindow],
    summary: "Craftsman bungalow with a front porch and a new kitchen.",
    description:
      "A 1931 craftsman with a full-width porch, tapered columns and a kitchen rebuilt in 2024. The detached studio in back is wired and insulated for a home office.",
    features: ["Kitchen rebuilt (2024)", "Full-width front porch", "Insulated backyard studio", "Original fir floors", "New water heater"],
    familyNotes: ["Backyard studio for remote work", "Dual-language elementary", "Walk to the bike path"],
  },
];

export const team = [
  {
    name: "Danielle Brooks",
    role: "Founder & principal broker",
    image: photos.agentDanielle,
    bio: "Danielle bought her first home at 26 with a down payment assistance grant, and she has helped more than 400 families do the same since founding Haven Row in 2014.",
    phone: "(555) 214-7701",
  },
  {
    name: "Marcus Reed",
    role: "First-time buyer specialist",
    image: photos.agentMarcus,
    bio: "A former credit counselor, Marcus helps buyers get loan-ready, often six to twelve months before they start touring homes.",
    phone: "(555) 214-7702",
  },
  {
    name: "Emily Carter",
    role: "Family relocation lead",
    image: photos.agentEmily,
    bio: "Emily handles move-up and relocation buyers, coordinating the sale of a starter home with the purchase of the next one.",
    phone: "(555) 214-7703",
  },
  {
    name: "Jake Sullivan",
    role: "Neighborhood & schools expert",
    image: photos.agentJake,
    bio: "Jake grew up in Linden Park, coaches youth soccer and knows which streets have the best sledding hill.",
    phone: "(555) 214-7704",
  },
  {
    name: "Keisha Morgan",
    role: "Buyer's agent",
    image: photos.agentKeisha,
    bio: "Keisha specializes in townhomes and condos, and in negotiating seller credits that cover closing costs.",
    phone: "(555) 214-7705",
  },
  {
    name: "Andre Thompson",
    role: "Mortgage partner liaison",
    image: photos.agentAndre,
    bio: "Andre connects buyers with lenders who offer FHA, VA, USDA and down payment assistance programs.",
    phone: "(555) 214-7706",
  },
];

export const testimonials = [
  {
    quote:
      "We thought we were two years away from buying. Marcus found a grant we qualified for and we closed in four months. Our daughter's school is at the end of our street.",
    name: "Tasha & Darnell W.",
    detail: "First home in Maple Hollow",
    image: photos.familyCouch,
  },
  {
    quote:
      "Keisha negotiated $9,000 in seller credits on our townhome. That covered almost all of our closing costs, which we had no idea was even possible.",
    name: "Lauren & Matt K.",
    detail: "Townhome on Cedar Row",
    image: photos.coupleModelHouse,
  },
  {
    quote:
      "Selling our starter home and buying a bigger one at the same time terrified me. Emily lined up both closings on the same day and the kids never noticed.",
    name: "Monique J.",
    detail: "Moved up to Brookside Commons",
    image: photos.familyKitchenCooking,
  },
  {
    quote:
      "Jake told us which streets flood in spring and which ones have the best trick-or-treating. You don't get that from a listing app.",
    name: "Sarah & Ben H.",
    detail: "Family home in Linden Park",
    image: photos.familyOfThree,
  },
];

export const faqs = [
  {
    q: "How much do I really need for a down payment?",
    a: "Less than most people think. FHA loans start at 3.5% down, some conventional loans at 3%, and VA and USDA loans can be 0% down for eligible buyers. Down payment assistance programs can cover part or all of that. We'll show you which ones fit your situation on the first call.",
  },
  {
    q: "Does it cost anything to work with Haven Row as a buyer?",
    a: "The first consultation and the buyer playbook are free. When you buy, our commission is agreed in writing before we tour homes, and in many cases it is paid by the seller or negotiated into the deal. We'll walk you through it so there are no surprises.",
  },
  {
    q: "My credit isn't perfect. Should I still reach out?",
    a: "Yes. Many programs accept scores in the 580–620 range, and our team includes a former credit counselor who can map out what to improve and how long it typically takes.",
  },
  {
    q: "How long does buying a home take?",
    a: "Most of our first-time buyers go from first call to keys in 60 to 120 days. Getting pre-approved takes a few days; the search varies; and closing usually takes 30 to 45 days once your offer is accepted.",
  },
  {
    q: "We need to sell our current home to buy the next one. Can you help?",
    a: "That's what our family relocation team does every week. We can time both closings together, look at bridge financing, or negotiate a rent-back so you only move once.",
  },
  {
    q: "What are closing costs, and who pays them?",
    a: "Closing costs are lender, title and government fees, usually 2–5% of the price. Buyers typically pay them, but they can often be reduced with seller credits, lender credits or assistance programs.",
  },
];

export function getListing(slug: string) {
  return listings.find((l) => l.slug === slug);
}

export function getNeighborhood(slug: string) {
  return neighborhoods.find((n) => n.slug === slug);
}

export const currency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/** Standard amortized monthly principal & interest. */
export function monthlyPayment(principal: number, annualRatePct: number, years = 30) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}
