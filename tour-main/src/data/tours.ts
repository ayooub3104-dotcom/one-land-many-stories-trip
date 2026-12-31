export type TourCategory =
  | "Desert Adventures"
  | "Mountains & Nature"
  | "City & Culture"
  | "Multi-Day Desert Trips";

export type LanguageCode = "en" | "fr" | "ar" | "es" | "it";

export interface TourOption {
  title: string;
  inclusions: string;
  groupPrice: string;
  privatePrice: string;
  pickUpTime: string;
}

export interface Tour {
  id: string;
  name: string;
  category: TourCategory;
  shortDescription: string;
  description: string;
  inclusions: string;
  groupPrice: string;
  privatePrice: string;
  currency?: string;
  groupPriceLabel?: string;
  privatePriceLabel?: string;
  /** Private trips priced per person by group size: cards show only the lowest price. */
  perPersonFrom?: boolean;
  pickUpTime: string;
  duration: string;
  image: string;
  mapEmbedUrl?: string;
  highlights: string[];
  options?: TourOption[];
}

/** Last real change to the tour texts or prices. Update it with them: the sitemap tells Google this date. */
export const TOURS_UPDATED = "2026-12-31";

export const contactInfo = {
  phone: "+212 667-855132",
  phoneRaw: "+212667855132",
  whatsapp: "212667855132",
  website: "one-land-many-stories-trip.com",
  email: "onelandmanystoriestrip@gmail.com",
  address: "Marrakesh Derb Tizougarine rue Dar El Bacha, 40030",
};

export function getTourWhatsAppLink(tour: Pick<Tour, "name" | "duration" | "groupPrice" | "options">) {
  // For tours with packages, quote the cheapest package (the price shown on the page).
  const optionPrices = (tour.options ?? [])
    .map((option) => Number.parseFloat(option.groupPrice.match(/\d+(?:\.\d+)?/)?.[0] ?? ""))
    .filter((value) => Number.isFinite(value));
  const fromPrice = optionPrices.length ? `${Math.min(...optionPrices)} €` : tour.groupPrice;
  const price = fromPrice ? ` Price from ${fromPrice}.` : "";
  const message = `Hello! I'm interested in the tour: ${tour.name} (${tour.duration}).${price} Can you send me more information?`;
  return `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const categories: TourCategory[] = [
  "Desert Adventures",
  "Mountains & Nature",
  "City & Culture",
  "Multi-Day Desert Trips",
];

const baseTours: Tour[] = [
  {
    id: "ultimate-11-day-moroccan-discovery",
    name: "From North to South: 11-Day Moroccan Discovery",
    category: "Multi-Day Desert Trips",
    shortDescription:
      "A private 11-day journey from Tangier to Marrakech through Chefchaouen, Fes, the Sahara dunes of Merzouga, the Dades Valley and Ait Ben Haddou.",
    description:
      "Travel from Tangier's Mediterranean charm to the golden dunes of the Sahara and the vibrant streets of Marrakech. Discover Morocco at a beautifully considered pace, with private transport, local guides, a camel trek, and two nights around Merzouga.",
    inclusions: "Private transport + driver-guide + accommodation",
    groupPrice: "1500 €",
    privatePrice: "1500 €",
    perPersonFrom: true,
    pickUpTime: "Tangier",
    duration: "11 Days / 10 Nights",
    image: "/images/desert-merzouga-6.webp",
    highlights: [
      "Chefchaouen and Akchour Waterfalls",
      "Fes medina and Marrakech souks",
      "Two nights in Merzouga with camel trekking",
      "Ait Ben Haddou and the High Atlas",
    ],
  },
  {
    id: "casablanca-morocco-journey",
    name: "10-Day Moroccan Journey – Begin and End in Casablanca 🌞",
    category: "Multi-Day Desert Trips",
    shortDescription:
      "A private journey starting and ending in Casablanca, through Chefchaouen, Fes, the Sahara, Todra Gorges, Ait Ben Haddou and Marrakech.",
    description:
      "Travel from Casablanca through Morocco's blue mountain towns, imperial medinas, Sahara dunes, dramatic gorges, and Marrakech before returning to Casablanca.",
    inclusions: "Transportation + guide + hotel, riad & camp accommodation",
    groupPrice: "800 €",
    privatePrice: "1800 €",
    perPersonFrom: true,
    pickUpTime: "Casablanca",
    duration: "10 Days / 9 Nights",
    image: "/images/casablanca-1.webp",
    mapEmbedUrl:
      "https://maps.google.com/maps/d/embed?mid=1efZQbk4SW9PkskSyr5d7Kq2Egveg4FE&ehbc=2E312F",
    highlights: [
      "Casablanca landmarks: Hassan II Mosque and a warm welcome at the gateway to Morocco",
      "Chefchaouen and Akchour Waterfalls in the Rif Mountains",
      "Fes medina, Al Quaraouiyine University, souks and artisan workshops",
      "Sahara camel trek, Berber drum party and solar-powered luxury camp",
      "Todra Gorges and the High Atlas crossing via Tizi n'Tichka Pass",
      "Ait Ben Haddou, Marrakech gardens, palaces and traditional souks",
    ],
  },
  {
    id: "fes-desert-marrakech-10-nights",
    name: "Explore Morocco in 10 Nights – Fes, Desert & Marrakech",
    category: "Multi-Day Desert Trips",
    shortDescription:
      "A private journey from Fes through Chefchaouen, the Sahara, Dadès Gorges, Ait Ben Haddou, and Marrakech.",
    description:
      "Discover Morocco from the blue streets of Chefchaouen and the ancient medina of Fes to the Sahara, Dadès Gorges, Ait Ben Haddou, and Marrakech.",
    inclusions: "Transportation + guide + hotel, riad & camp accommodation",
    groupPrice: "1500 €",
    privatePrice: "2000 €",
    perPersonFrom: true,
    pickUpTime: "Fes",
    duration: "11 Days / 10 Nights",
    image: "/images/fes-tours-1.webp",
    mapEmbedUrl:
      "https://maps.google.com/maps/d/embed?mid=1PVEgup3feetdScwDWNCaI-HwNETWhGY&ehbc=2E312F",
    highlights: [
      "Imperial Cities: Fes medina and Marrakech's souks",
      "Blue Pearl: Chefchaouen and Akchour Waterfalls",
      "Sahara Experience: camel trekking and two desert nights",
      "UNESCO Sites: Ait Ben Haddou and ancient medinas",
      "Dramatic Landscapes: High Atlas, Todra and Dades Gorges",
      "Gardens, hammams and traditional Moroccan crafts",
    ],
  },
  {
    id: "agafay-desert",
    name: "Agafay Desert",
    category: "Desert Adventures",
    shortDescription:
      "Agafay desert tour from Marrakech: pick your package with quad, camel ride, pool, or dinner and a live show under the stars. Hotel pickup included.",
    description:
      "Just a short drive from Marrakech, the rocky Agafay Desert offers a stunning escape with a variety of activities. Ride camels across the stone desert landscape, feel the thrill of quad biking over rugged terrain, and enjoy time by the pool or a traditional dinner and live show under the stars.",
    inclusions: "Transportation + activity",
    groupPrice: "30 €",
    privatePrice: "90 €",
    pickUpTime: "9 AM / 2 PM / 3 PM",
    duration: "Half / Full day",
    image:
      "https://images.pexels.com/photos/24193958/pexels-photo-24193958.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Choose your preferred Agafay activity package",
      "Pool access and desert dining options",
      "Quad, camel, and evening show experiences",
      "Flexible pick-up times throughout the day",
    ],
    options: [
      {
        title: "Transportation + Quad + Camel + pool + dinner & show",
        inclusions: "Quad ride, camel ride, pool access, dinner & show",
        groupPrice: "50 €",
        privatePrice: "180 €",
        pickUpTime: "3 PM",
      },
      {
        title: "Transportation + Quad + pool + dinner & show",
        inclusions: "Quad ride, pool access, dinner & show",
        groupPrice: "45 €",
        privatePrice: "160 €",
        pickUpTime: "3 PM",
      },
      {
        title: "Transportation + Camel + pool + dinner & show",
        inclusions: "Camel ride, pool access, dinner & show",
        groupPrice: "40 €",
        privatePrice: "130 €",
        pickUpTime: "3 PM",
      },
      {
        title: "Transportation + pool & lunch",
        inclusions: "Pool access and lunch",
        groupPrice: "55 €",
        privatePrice: "130 €",
        pickUpTime: "9 AM",
      },
      {
        title: "Transportation + pool + dinner & show",
        inclusions: "Pool access, dinner & show",
        groupPrice: "35 €",
        privatePrice: "130 €",
        pickUpTime: "3 PM",
      },
      {
        title: "Transportation + 2h Quad",
        inclusions: "2-hour quad adventure",
        groupPrice: "45 €",
        privatePrice: "140 €",
        pickUpTime: "9 AM / 2 PM",
      },
      {
        title: "Transportation + 1h Camel",
        inclusions: "1-hour camel trek",
        groupPrice: "30 €",
        privatePrice: "90 €",
        pickUpTime: "9 AM / 2 PM",
      },
    ],
  },
  {
    id: "palmeraie",
    name: "Palmeraie",
    category: "Desert Adventures",
    shortDescription:
      "Half-day adventure in the Marrakech palm grove: choose quad biking, a camel ride, a buggy or a horse ride, with pickup from your hotel or riad.",
    description:
      "Explore the lush Palmeraie — Marrakech's vast palm grove — on a half-day adventure. Choose from quad biking, dune buggy rides, camel treks through the oasis, or horseback riding along shaded trails. A perfect blend of adrenaline and natural beauty just outside the city.",
    inclusions: "Transportation + activity",
    groupPrice: "30 €",
    privatePrice: "50 €",
    pickUpTime: "9:00 AM / 2:00 PM",
    duration: "Half day",
    image:
      "https://images.pexels.com/photos/28076410/pexels-photo-28076410.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Palm grove quad and camel adventures",
      "Buggy and horseback experiences available",
      "Flexible departures for half-day excursions",
      "Ideal blend of thrill and scenic nature",
    ],
    options: [
      {
        title: "Transportation + 2H Quad + 1H Camel",
        inclusions: "2-hour quad + 1-hour camel",
        groupPrice: "40 €",
        privatePrice: "90 €",
        pickUpTime: "9 AM / 2 PM",
      },
      {
        title: "Transportation & 2H Quad",
        inclusions: "2-hour quad ride",
        groupPrice: "35 €",
        privatePrice: "80 €",
        pickUpTime: "9 AM / 2 PM",
      },
      {
        title: "Transportation & 1H Camel",
        inclusions: "1-hour camel trek",
        groupPrice: "30 €",
        privatePrice: "50 €",
        pickUpTime: "9 AM / 2 PM",
      },
      {
        title: "Transportation + 2H Quad & 1H Horse",
        inclusions: "2-hour quad + 1-hour horse ride",
        groupPrice: "60 €",
        privatePrice: "130 €",
        pickUpTime: "9 AM / 2 PM",
      },
      {
        title: "Transportation & 1h Horse",
        inclusions: "1-hour horse ride",
        groupPrice: "40 €",
        privatePrice: "85 €",
        pickUpTime: "9 AM / 2 PM",
      },
      {
        title: "Transportation & 2h Buggy",
        inclusions: "2-hour buggy adventure",
        groupPrice: "50 €",
        privatePrice: "110 €",
        pickUpTime: "9 AM / 2 PM",
      },
    ],
  },
  {
    id: "hot-air-balloon",
    name: "Hot Air Balloon",
    category: "Desert Adventures",
    shortDescription:
      "Sunrise flights over Palmeraie plains and Berber villages with Atlas Mountains views, plus a Berber breakfast.",
    description:
      "Experience the magic of a sunrise hot air balloon flight over the Palmeraie plains and traditional Berber villages. Take in breathtaking panoramic views of the Atlas Mountains as the golden light washes over the landscape. After landing, enjoy a traditional Berber breakfast in the heart of the countryside.",
    inclusions: "Transportation + balloon + breakfast",
    groupPrice: "75 €",
    privatePrice: "285 €",
    pickUpTime: "5:00 AM",
    duration: "Half day",
    image:
      "https://images.pexels.com/photos/38540299/pexels-photo-38540299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Sunrise balloon flight",
      "Aerial views of Palmeraie & Berber villages",
      "Atlas Mountains panorama",
      "Traditional Berber breakfast",
    ],
  },
  {
    id: "ouzoud-waterfalls",
    name: "Ouzoud Waterfalls",
    category: "Mountains & Nature",
    shortDescription:
      "Day trip with a 3-hour scenic drive, guided hike along 110-meter cascades, wild monkey spotting, optional boat ride, and lunch views.",
    description:
      "Journey through the Moroccan countryside on a 3-hour scenic drive to the magnificent Ouzoud Waterfalls, the highest cascades in North Africa at 110 meters. Take a guided hike along the falls, spot wild Barbary macaque monkeys in their natural habitat, enjoy an optional boat ride to the base of the falls, and savor lunch with stunning waterfall views.",
    inclusions: "Transportation",
    groupPrice: "20 €",
    privatePrice: "155 €",
    pickUpTime: "8:00 AM",
    duration: "Full day",
    image:
      "https://images.pexels.com/photos/38277704/pexels-photo-38277704.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "110-meter cascading waterfalls",
      "Wild Barbary macaque monkey spotting",
      "Guided hike along the falls",
      "Optional boat ride & lunch with views",
    ],
  },
  {
    id: "ourika-valley",
    name: "Ourika Valley",
    category: "Mountains & Nature",
    shortDescription:
      "Visit a Berber house and a local market, walk to the seven waterfalls and relax by the river on a day trip to the Ourika Valley from Marrakech.",
    description:
      "Escape to the beautiful Ourika Valley in the Atlas Mountains. Visit traditional Berber houses to learn about local life, explore vibrant weekly markets where locals buy and sell goods, hike to seven cascading waterfalls, and relax by the cool river waters surrounded by stunning mountain scenery.",
    inclusions: "Transportation & guide",
    groupPrice: "20 €",
    privatePrice: "75 €",
    pickUpTime: "9:00 AM",
    duration: "Full day",
    image:
      "https://images.pexels.com/photos/28200419/pexels-photo-28200419.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Traditional Berber house visits",
      "Weekly local market exploration",
      "Hike to seven cascading waterfalls",
      "Relax by the mountain river",
    ],
  },
  {
    id: "essaouira",
    name: "Essaouira",
    category: "City & Culture",
    shortDescription:
      "Coastal day trip with argan oil cooperative stops, free time at the medina and ramparts, and seaside seafood dining.",
    description:
      "Head to the Atlantic coast for a day in the charming fortified town of Essaouira. Stop at argan oil cooperatives along the way to see how Morocco's famous oil is made, enjoy free time exploring the UNESCO-listed medina and historic ramparts, and dine on fresh seafood by the seaside.",
    inclusions: "Transportation",
    groupPrice: "20 €",
    privatePrice: "140 €",
    pickUpTime: "8:00 AM",
    duration: "Full day",
    image:
      "https://images.pexels.com/photos/38785627/pexels-photo-38785627.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Argan oil cooperative visits",
      "Free time at the UNESCO medina & ramparts",
      "Seaside seafood dining",
      "Coastal Atlantic scenery",
    ],
  },
  {
    id: "ouarzazate-ait-ben-haddou",
    name: "Ouarzazate & Aït Ben Haddou",
    category: "City & Culture",
    shortDescription:
      "Scenic drive over Tizi n'Tichka Pass, guided tour of UNESCO Kasbah Aït Ben Haddou, and Kasbah Taourirt or Cinema Studios.",
    description:
      "Travel through the dramatic Tizi n'Tichka mountain pass to reach the iconic Kasbah Aït Ben Haddou, a UNESCO World Heritage Site featured in countless films. Enjoy a guided tour of the ancient mud-brick fortress, then visit either the historic Kasbah Taourirt or the famous Cinema Studios in Ouarzazate, the Hollywood of Africa.",
    inclusions: "Transportation + guide",
    groupPrice: "30 €",
    privatePrice: "155 €",
    pickUpTime: "7:00 AM",
    duration: "Full day",
    image:
      "https://images.pexels.com/photos/29976840/pexels-photo-29976840.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Scenic Tizi n'Tichka Pass drive",
      "UNESCO Kasbah Aït Ben Haddou guided tour",
      "Kasbah Taourirt visit",
      "Cinema Studios of Ouarzazate",
    ],
  },
  {
    id: "imlil",
    name: "Imlil (Atlas Mountains)",
    category: "Mountains & Nature",
    shortDescription:
      "Escape to a Berber village at the foot of Mount Toubkal with light hiking or mule riding and a traditional family lunch.",
    description:
      "Retreat to Imlil, a picturesque Berber village nestled at the foot of Mount Toubkal, North Africa's highest peak. Enjoy light hiking or mule riding through walnut orchards and mountain trails, and experience authentic Berber hospitality with a traditional lunch shared with a local family in their home.",
    inclusions: "Transportation + guide + lunch",
    groupPrice: "40 €",
    privatePrice: "135 €",
    pickUpTime: "9:00 AM",
    duration: "Full day",
    image:
      "https://images.pexels.com/photos/35449705/pexels-photo-35449705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Berber village at the foot of Mount Toubkal",
      "Light hiking or mule riding",
      "Traditional lunch with a local family",
      "Stunning Atlas Mountain scenery",
    ],
  },
  {
    id: "cooking-class",
    name: "Cooking Class",
    category: "City & Culture",
    shortDescription:
      "Shop for fresh ingredients at the market and prepare traditional dishes — tagine, couscous, and mint tea — with a local family.",
    description:
      "Dive into Moroccan cuisine with a hands-on cooking class. Start at the local market, shopping for fresh ingredients alongside your host, then learn to prepare traditional dishes — tagine, couscous, and the perfect glass of mint tea — in the home of a local family. A delicious and immersive cultural experience.",
    inclusions: "Shopping + lesson + food",
    groupPrice: "40 €",
    privatePrice: "75 €",
    pickUpTime: "10:00 AM",
    duration: "Half day",
    image:
      "https://images.pexels.com/photos/2287528/pexels-photo-2287528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Market shopping for fresh ingredients",
      "Hands-on tagine & couscous preparation",
      "Learn the art of Moroccan mint tea",
      "Cook with a local family in their home",
    ],
  },
  {
    id: "chez-ali",
    name: "Chez Ali Dinner Show",
    category: "City & Culture",
    shortDescription:
      "Evening of Moroccan cuisine under traditional tents with folklore, Gnawa musicians, and horseback equestrian shows.",
    description:
      "Spend an unforgettable evening at Chez Ali, a spectacular dinner show venue outside Marrakech. Dine on traditional Moroccan cuisine served under large decorated tents, then enjoy a vibrant show featuring folklore performances, Gnawa musicians, and the thrilling Fantasia horseback equestrian spectacle.",
    inclusions: "Transportation + dinner & show",
    groupPrice: "50 €",
    privatePrice: "110 €",
    pickUpTime: "8:00 PM",
    duration: "Evening",
    image:
      "https://images.pexels.com/photos/30374215/pexels-photo-30374215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Moroccan dinner under traditional tents",
      "Folklore performances",
      "Gnawa musicians",
      "Fantasia horseback equestrian show",
    ],
  },
  {
    id: "desert-chegaga",
    name: "Desert Chegaga (3 Days / 2 Nights)",
    category: "Multi-Day Desert Trips",
    shortDescription:
      "Traverses Tizi n'Tichka, Agdz, Draa Valley, M'hamid, and Foum Zguid with guesthouse and desert camp stays with nomadic music.",
    description:
      "Embark on a 3-day, 2-night desert adventure across southern Morocco. Cross the Tizi n'Tichka Pass, visit Agdz and the lush Draa Valley, reach the dunes of M'hamid, and return via the remote Foum Zguid road. Overnight in a comfortable guesthouse and a desert camp, with camel trekking and nomadic music around the campfire.",
    inclusions:
      "Transport + guide + camel + hotel/camp (dinner + breakfast)",
    groupPrice: "130 € / 80 €",
    privatePrice: "660 €",
    pickUpTime: "7:00 AM",
    duration: "3 days / 2 nights",
    image:
      "https://images.pexels.com/photos/5614643/pexels-photo-5614643.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Tizi n'Tichka, Agdz & Draa Valley",
      "M'hamid dunes & Foum Zguid road",
      "Overnight guesthouse & desert camp",
      "Camel trekking & nomadic music",
    ],
  },
  {
    id: "desert-merzouga",
    name: "Desert Merzouga (3 Days / 2 Nights)",
    category: "Multi-Day Desert Trips",
    shortDescription:
      "Travels through Dades Gorge, Todra Gorge, and Erg Chebbi dunes with camel trekking and an overnight desert camp stay.",
    description:
      "Journey through some of Morocco's most spectacular landscapes on this 3-day, 2-night trip. Travel through the dramatic Dades Gorge and the towering Todra Gorge, then reach the golden Erg Chebbi dunes near Merzouga. Enjoy a camel trek into the Sahara and spend the night at a desert camp under the stars.",
    inclusions:
      "Transport + guide + camel + hotel/camp (dinner + breakfast)",
    groupPrice: "130 € / 80 €",
    privatePrice: "660 €",
    pickUpTime: "7:00 AM",
    duration: "3 days / 2 nights",
    image:
      "https://images.pexels.com/photos/26746622/pexels-photo-26746622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    highlights: [
      "Dades Gorge & Todra Gorge",
      "Erg Chebbi golden dunes",
      "Camel trek into the Sahara",
      "Overnight desert camp under the stars",
    ],
  },
  {
    id: "private-local-guide-marrakech",
    name: "Private Tour Guide in Marrakech",
    category: "City & Culture",
    shortDescription:
      "Explore the medina, the souks and the hidden corners of Marrakech with a private guide born and raised in the city. Half or full day, several languages.",
    description:
      "Discover Marrakech with a private local expert guide who was born and raised in the city. Explore the medina, souks, history, culture, and food with a flexible itinerary tailored to you. Choose a half-day or full-day experience, focused entirely on Marrakech.",
    inclusions: "Private local guide in Marrakech",
    groupPrice: "60 €",
    privatePrice: "120 €",
    currency: "€",
    groupPriceLabel: "Half Day",
    privatePriceLabel: "Full Day",
    pickUpTime: "Marrakech",
    duration: "Half Day / Full Day",
    image: "/images/local-guide.webp",
    highlights: [
      "Local expert guide, born and raised in Marrakech",
      "Multilingual guide: English, French, Spanish, Arabic, and more",
      "In-depth knowledge of the medina, souks, history, culture, and food",
      "Flexible half-day or full-day itinerary",
      "Marrakech only, with no multi-day trips or other cities",
    ],
  },
];

const categoryLabels: Record<LanguageCode, Record<TourCategory, string>> = {
  en: {
    "Desert Adventures": "Desert Adventures",
    "Mountains & Nature": "Mountains & Nature",
    "City & Culture": "City & Culture",
    "Multi-Day Desert Trips": "Multi-Day Desert Trips",
  },
  fr: {
    "Desert Adventures": "Aventures du désert",
    "Mountains & Nature": "Montagnes & Nature",
    "City & Culture": "Ville & Culture",
    "Multi-Day Desert Trips": "Circuits désert de plusieurs jours",
  },
  ar: {
    "Desert Adventures": "مغامرات الصحراء",
    "Mountains & Nature": "الجبال والطبيعة",
    "City & Culture": "المدينة والثقافة",
    "Multi-Day Desert Trips": "رحلات الصحراء متعددة الأيام",
  },
  es: {
    "Desert Adventures": "Aventuras del desierto",
    "Mountains & Nature": "Montañas y naturaleza",
    "City & Culture": "Ciudad y cultura",
    "Multi-Day Desert Trips": "Viajes al desierto de varios días",
  },
  it: {
    "Desert Adventures": "Avventure del deserto",
    "Mountains & Nature": "Montagne e natura",
    "City & Culture": "Città e cultura",
    "Multi-Day Desert Trips": "Viaggi nel deserto di più giorni",
  },
};

const localizedTourText: Record<LanguageCode, Record<string, Partial<Tour>>> = {
  en: {
    "private-local-guide-marrakech": {
      name: "Private Tour Guide in Marrakech",
      shortDescription:
        "Explore the medina, the souks and the hidden corners of Marrakech with a private guide born and raised in the city. Half or full day, several languages.",
      description:
        "Discover Marrakech with a private local expert guide who was born and raised in the city. Explore the medina, souks, history, culture, and food with a flexible itinerary tailored to you. Choose a half-day or full-day experience, focused entirely on Marrakech.",
      inclusions: "Private local guide in Marrakech",
      groupPriceLabel: "Half Day",
      privatePriceLabel: "Full Day",
      pickUpTime: "Marrakech",
      duration: "Half Day / Full Day",
      highlights: [
        "Local expert guide, born and raised in Marrakech",
        "Multilingual guide: English, French, Spanish, Arabic, and more",
        "In-depth knowledge of the medina, souks, history, culture, and food",
        "Flexible half-day or full-day itinerary",
        "Marrakech only, with no multi-day trips or other cities",
      ],
    },
    "fes-desert-marrakech-10-nights": {
      name: "Explore Morocco in 10 Nights – Fes, Desert & Marrakech",
      shortDescription: "A private journey from Fes through Chefchaouen, the Sahara, Dadès Gorges, Ait Ben Haddou, and Marrakech.",
      description: "Discover Morocco from the blue streets of Chefchaouen and the ancient medina of Fes to the Sahara, Dadès Gorges, Ait Ben Haddou, and Marrakech.",
      inclusions: "Transportation + guide + hotel, riad & camp accommodation",
      pickUpTime: "Fes",
      duration: "11 Days / 10 Nights",
      highlights: ["Imperial Cities: Fes medina and Marrakech's souks", "Blue Pearl: Chefchaouen and Akchour Waterfalls", "Sahara Experience: camel trekking and two desert nights", "UNESCO Sites: Ait Ben Haddou and ancient medinas", "Dramatic Landscapes: High Atlas, Todra and Dades Gorges", "Gardens, hammams and traditional Moroccan crafts"],
    },
    "casablanca-morocco-journey": {
      name: "10-Day Moroccan Journey – Begin and End in Casablanca 🌞",
      shortDescription: "A private journey starting and ending in Casablanca, through Chefchaouen, Fes, the Sahara, Todra Gorges, Ait Ben Haddou and Marrakech.",
      description: "Travel from Casablanca through Morocco's blue mountain towns, imperial medinas, Sahara dunes, dramatic gorges, and Marrakech before returning to Casablanca.",
      inclusions: "Transportation + guide + hotel, riad & camp accommodation",
      pickUpTime: "Casablanca",
      duration: "10 Days / 9 Nights",
      highlights: ["Casablanca landmarks and the Hassan II Mosque", "Chefchaouen and Akchour Waterfalls", "Fes medina, souks and artisan workshops", "Sahara camel trek and luxury desert camp", "Todra Gorges and the High Atlas", "Ait Ben Haddou and Marrakech gardens"],
    },
  },
  fr: {
    "private-local-guide-marrakech": {
      name: "Guide local privé à Marrakech",
      shortDescription:
        "Visitez Marrakech avec un guide privé né dans la ville : médina, souks et lieux cachés, en plusieurs langues, sur une demi-journée ou une journée.",
      description:
        "Découvrez Marrakech avec un guide local privé, expert, né et élevé dans la ville. Explorez la médina, les souks, l'histoire, la culture et la gastronomie grâce à un itinéraire flexible adapté à vos envies. Choisissez une demi-journée ou une journée complète, entièrement consacrée à Marrakech.",
      inclusions: "Guide local privé à Marrakech",
      groupPriceLabel: "Demi-journée",
      privatePriceLabel: "Journée complète",
      pickUpTime: "Marrakech",
      duration: "Demi-journée / Journée complète",
      highlights: [
        "Guide local expert, né et élevé à Marrakech",
        "Guide multilingue : anglais, français, espagnol, arabe et plus",
        "Connaissance approfondie de la médina, des souks, de l'histoire, de la culture et de la gastronomie",
        "Itinéraire flexible d'une demi-journée ou d'une journée complète",
        "Marrakech uniquement, sans circuit de plusieurs jours ni autre ville",
      ],
    },
    "agafay-desert": {
      name: "Désert d'Agafay",
      shortDescription:
        "Excursion dans le désert d'Agafay depuis Marrakech : quad, balade à dos de chameau, piscine ou dîner-spectacle sous les étoiles, transport inclus.",
      description:
        "À courte distance de Marrakech, le désert rocheux d'Agafay offre une belle escapade et de nombreuses activités. Traversez ce paysage de pierre à dos de chameau, vivez l'adrénaline du quad sur les pistes, puis profitez de la piscine ou d'un dîner traditionnel avec spectacle sous les étoiles.",
      inclusions: "Transport + activité",
      pickUpTime: "9h / 14h / 15h",
      duration: "Demi-journée / journée",
      highlights: [
        "Choisissez la formule Agafay qui vous convient",
        "Accès à la piscine et repas dans le désert",
        "Quad, chameau et spectacle en soirée",
        "Horaires de prise en charge flexibles toute la journée",
      ],
      options: [
        { title: "Transport + Quad + Chameau + piscine + dîner & spectacle", inclusions: "Balade en quad, chameau, accès piscine, dîner & spectacle", groupPrice: "50 €", privatePrice: "180 €", pickUpTime: "15h" },
        { title: "Transport + Quad + piscine + dîner & spectacle", inclusions: "Quad, accès piscine, dîner & spectacle", groupPrice: "45 €", privatePrice: "160 €", pickUpTime: "15h" },
        { title: "Transport + Chameau + piscine + dîner & spectacle", inclusions: "Chameau, accès piscine, dîner & spectacle", groupPrice: "40 €", privatePrice: "130 €", pickUpTime: "15h" },
        { title: "Transport + piscine & déjeuner", inclusions: "Accès piscine et déjeuner", groupPrice: "55 €", privatePrice: "130 €", pickUpTime: "9h" },
        { title: "Transport + piscine + dîner & spectacle", inclusions: "Accès piscine, dîner & spectacle", groupPrice: "35 €", privatePrice: "130 €", pickUpTime: "15h" },
        { title: "Transport + Quad 2h", inclusions: "Aventure quad de 2 heures", groupPrice: "45 €", privatePrice: "140 €", pickUpTime: "9h / 14h" },
        { title: "Transport + Chameau 1h", inclusions: "Trek chameau de 1 heure", groupPrice: "30 €", privatePrice: "90 €", pickUpTime: "9h / 14h" },
      ],
    },
    palmeraie: {
      name: "Palmeraie",
      shortDescription:
        "Une demi-journée dans la palmeraie de Marrakech : quad, balade à dos de chameau, buggy ou cheval, avec transport depuis votre hôtel ou riad.",
      description:
        "Découvrez la Palmeraie, la vaste oasis de palmiers aux portes de Marrakech, lors d'une aventure d'une demi-journée. Au choix : quad, buggy, balade à dos de chameau entre les palmiers ou promenade à cheval sur des sentiers ombragés. Le bon mélange d'adrénaline et de nature, juste à la sortie de la ville.",
      inclusions: "Transport + activité",
      pickUpTime: "9:00 / 14:00",
      duration: "Demi-journée",
      highlights: [
        "Quad et chameau dans la palmeraie",
        "Buggy et cheval également possibles",
        "Départs flexibles le matin ou l'après-midi",
        "Un bon équilibre entre sensations et nature",
      ],
      options: [
        { title: "Transport + Quad 2H + Chameau 1H", inclusions: "Quad 2h + chameau 1h", groupPrice: "40 €", privatePrice: "90 €", pickUpTime: "9h / 14h" },
        { title: "Transport & Quad 2H", inclusions: "Balade en quad 2h", groupPrice: "35 €", privatePrice: "80 €", pickUpTime: "9h / 14h" },
        { title: "Transport & Chameau 1H", inclusions: "Trek chameau 1h", groupPrice: "30 €", privatePrice: "50 €", pickUpTime: "9h / 14h" },
        { title: "Transport + Quad 2H & Cheval 1H", inclusions: "Quad 2h + cheval 1h", groupPrice: "60 €", privatePrice: "130 €", pickUpTime: "9h / 14h" },
        { title: "Transport & Cheval 1h", inclusions: "Balade à cheval 1h", groupPrice: "40 €", privatePrice: "85 €", pickUpTime: "9h / 14h" },
        { title: "Transport & Buggy 2h", inclusions: "Aventure buggy 2h", groupPrice: "50 €", privatePrice: "110 €", pickUpTime: "9h / 14h" },
      ],
    },
    "hot-air-balloon": {
      name: "Montgolfière",
      shortDescription:
        "Vol en montgolfière à Marrakech au lever du soleil, au-dessus des plaines et des villages berbères, face à l'Atlas, avec petit-déjeuner berbère.",
      description:
        "Vivez la magie d'un vol en montgolfière au lever du soleil au-dessus des plaines de la Palmeraie et des villages berbères traditionnels. Profitez de vues panoramiques à couper le souffle sur l'Atlas tandis que la lumière dorée baigne le paysage. Après l'atterrissage, dégustez un petit-déjeuner berbère traditionnel au cœur de la campagne.",
      inclusions: "Transport + montgolfière + petit-déjeuner",
      pickUpTime: "5:00",
      duration: "Demi-journée",
      highlights: [
        "Vol au lever du soleil",
        "Vue aérienne de la Palmeraie et des villages berbères",
        "Panorama de l'Atlas",
        "Petit-déjeuner berbère traditionnel",
      ],
    },
    "ouzoud-waterfalls": {
      name: "Cascades d'Ouzoud",
      shortDescription:
        "Une journée aux cascades d'Ouzoud : 3 h de route panoramique, marche guidée le long des chutes de 110 m, singes en liberté et barque en option.",
      description:
        "Traversez la campagne marocaine pendant 3 heures jusqu'aux magnifiques cascades d'Ouzoud, les plus hautes d'Afrique du Nord avec 110 mètres. Suivez une marche guidée le long des chutes, observez les macaques de Barbarie dans leur milieu naturel, faites un tour en barque en option au pied des cascades et déjeunez avec une vue imprenable.",
      inclusions: "Transport",
      pickUpTime: "8:00",
      duration: "Journée complète",
      highlights: [
        "Cascades de 110 mètres de haut",
        "Macaques de Barbarie en liberté",
        "Marche guidée le long des chutes",
        "Barque en option et déjeuner avec vue",
      ],
    },
    "ourika-valley": {
      name: "Vallée de l'Ourika",
      shortDescription:
        "Visitez une maison berbère et un marché local, marchez jusqu'aux sept cascades et détendez-vous au bord de la rivière, dans l'Atlas près de Marrakech.",
      description:
        "Évadez-vous dans la belle vallée de l'Ourika, au cœur de l'Atlas. Visitez des maisons berbères traditionnelles pour découvrir la vie locale, parcourez les marchés hebdomadaires animés, marchez jusqu'aux sept cascades, puis détendez-vous au bord de la rivière, au milieu des montagnes.",
      inclusions: "Transport + guide",
      pickUpTime: "9:00",
      duration: "Journée complète",
      highlights: [
        "Visite de maisons berbères traditionnelles",
        "Découverte du marché hebdomadaire local",
        "Marche jusqu'aux sept cascades",
        "Détente au bord de la rivière",
      ],
    },
    essaouira: {
      name: "Essaouira",
      shortDescription:
        "Une journée sur la côte atlantique : coopérative d'huile d'argan, temps libre dans la médina et sur les remparts d'Essaouira, et poisson frais face à la mer.",
      description:
        "Direction la côte atlantique pour une journée dans la charmante ville fortifiée d'Essaouira. En chemin, arrêtez-vous dans des coopératives d'huile d'argan pour voir comment est fabriquée la célèbre huile du Maroc, explorez librement la médina classée à l'UNESCO et ses remparts historiques, puis savourez poisson et fruits de mer frais face à l'océan.",
      inclusions: "Transport",
      pickUpTime: "8:00",
      duration: "Journée complète",
      highlights: [
        "Arrêt dans des coopératives d'huile d'argan",
        "Temps libre dans la médina UNESCO et sur les remparts",
        "Poisson et fruits de mer au bord de l'océan",
        "Paysages de la côte atlantique",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "Ouarzazate & Aït Ben Haddou",
      shortDescription:
        "Route panoramique par le col du Tizi n'Tichka, visite guidée de la kasbah d'Aït Ben Haddou (UNESCO), puis kasbah Taourirt ou studios de cinéma.",
      description:
        "Franchissez l'impressionnant col du Tizi n'Tichka pour rejoindre la célèbre kasbah d'Aït Ben Haddou, classée au patrimoine mondial de l'UNESCO et décor de nombreux films. Suivez une visite guidée de cette ancienne forteresse en pisé, puis découvrez la kasbah Taourirt ou les fameux studios de cinéma d'Ouarzazate, le Hollywood de l'Afrique.",
      inclusions: "Transport + guide",
      pickUpTime: "7:00",
      duration: "Journée complète",
      highlights: [
        "Route panoramique du col du Tizi n'Tichka",
        "Visite guidée de la kasbah d'Aït Ben Haddou, classée à l'UNESCO",
        "Visite de la kasbah Taourirt",
        "Studios de cinéma d'Ouarzazate",
      ],
    },
    imlil: {
      name: "Imlil (Atlas)",
      shortDescription:
        "Une journée dans un village berbère au pied du mont Toubkal : marche facile ou balade à dos de mule, puis déjeuner traditionnel dans une famille locale.",
      description:
        "Partez pour Imlil, un village berbère pittoresque au pied du mont Toubkal, le plus haut sommet d'Afrique du Nord. Au programme : marche facile ou balade à dos de mule entre les noyers et les sentiers de montagne, puis déjeuner traditionnel partagé avec une famille locale, chez elle, pour découvrir la vraie hospitalité berbère.",
      inclusions: "Transport + guide + déjeuner",
      pickUpTime: "9:00",
      duration: "Journée complète",
      highlights: [
        "Village berbère au pied du mont Toubkal",
        "Marche facile ou balade à dos de mule",
        "Déjeuner traditionnel dans une famille locale",
        "Magnifiques paysages de l'Atlas",
      ],
    },
    "cooking-class": {
      name: "Cours de cuisine",
      shortDescription:
        "Cours de cuisine à Marrakech : achetez des produits frais au marché, puis préparez tajine, couscous et thé à la menthe chez une famille locale.",
      description:
        "Plongez dans la cuisine marocaine avec un cours pratique. Commencez au marché local, où vous choisissez les produits frais avec votre hôte, puis apprenez à préparer les plats traditionnels (tajine, couscous et thé à la menthe) dans la maison d'une famille locale. Une expérience culturelle savoureuse.",
      inclusions: "Courses au marché + cours + repas",
      pickUpTime: "10:00",
      duration: "Demi-journée",
      highlights: [
        "Achat de produits frais au marché",
        "Préparation d'un tajine et d'un couscous",
        "L'art du thé à la menthe marocain",
        "Cuisine avec une famille locale, chez elle",
      ],
    },
    "chez-ali": {
      name: "Dîner-spectacle Chez Ali",
      shortDescription:
        "Soirée Chez Ali près de Marrakech : dîner marocain sous de grandes tentes, troupes folkloriques, musiciens gnaoua et fantasia à cheval.",
      description:
        "Passez une soirée inoubliable Chez Ali, un lieu de dîner-spectacle hors du commun, aux portes de Marrakech. Dégustez la cuisine marocaine traditionnelle sous de grandes tentes décorées, puis assistez à un spectacle haut en couleur : troupes folkloriques, musiciens gnaoua et impressionnante fantasia à cheval.",
      inclusions: "Transport + dîner-spectacle",
      pickUpTime: "20:00",
      duration: "Soirée",
      highlights: [
        "Dîner marocain sous des tentes traditionnelles",
        "Troupes folkloriques",
        "Musiciens gnaoua",
        "Fantasia : spectacle équestre",
      ],
    },
    "desert-chegaga": {
      name: "Désert de Chegaga (3 jours / 2 nuits)",
      shortDescription:
        "3 jours et 2 nuits par le Tizi n'Tichka, Agdz, la vallée du Drâa et M'hamid : nuit en maison d'hôtes, camp dans le désert et musique nomade.",
      description:
        "Partez pour une aventure de 3 jours et 2 nuits dans le sud du Maroc. Franchissez le col du Tizi n'Tichka, découvrez Agdz et la verdoyante vallée du Drâa, rejoignez les dunes de M'hamid, puis revenez par la route isolée de Foum Zguid. Nuits dans une maison d'hôtes confortable et dans un camp du désert, avec balade à dos de chameau et musique nomade autour du feu.",
      inclusions: "Transport + guide + chameau + hôtel/camp (dîner + petit-déjeuner)",
      pickUpTime: "7:00",
      duration: "3 jours / 2 nuits",
      highlights: [
        "Tizi n'Tichka, Agdz et vallée du Drâa",
        "Dunes de M'hamid et route de Foum Zguid",
        "Nuits en maison d'hôtes et en camp dans le désert",
        "Balade à dos de chameau et musique nomade",
      ],
    },
    "desert-merzouga": {
      name: "Désert de Merzouga (3 jours / 2 nuits)",
      shortDescription:
        "Circuit de 3 jours par les gorges du Dadès et du Todra jusqu'aux dunes de l'Erg Chebbi, avec balade à dos de chameau et nuit en camp dans le désert.",
      description:
        "Parcourez quelques-uns des plus beaux paysages du Maroc lors de ce circuit de 3 jours et 2 nuits. Traversez les gorges du Dadès et du Todra, puis rejoignez les dunes dorées de l'Erg Chebbi, près de Merzouga. Partez à dos de chameau dans le Sahara et passez la nuit dans un camp sous les étoiles.",
      inclusions: "Transport + guide + chameau + hôtel/camp (dîner + petit-déjeuner)",
      pickUpTime: "7:00",
      duration: "3 jours / 2 nuits",
      highlights: [
        "Gorges du Dadès et du Todra",
        "Dunes dorées de l'Erg Chebbi",
        "Balade à dos de chameau dans le Sahara",
        "Nuit en camp sous les étoiles",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "Du Nord au Sud : l'ultime découverte du Maroc en 11 jours",
      shortDescription:
        "Un voyage privé de 11 jours de Tanger à Marrakech par Chefchaouen, Fès, les dunes de Merzouga dans le Sahara, le Dadès et Aït Ben Haddou.",
      description:
        "De la douceur méditerranéenne de Tanger aux dunes dorées du Sahara et aux rues animées de Marrakech, découvrez le Maroc à un rythme soigneusement pensé, avec transport privé, guides locaux, trek à dos de chameau et deux nuits près de Merzouga.",
      inclusions: "Transport privé + chauffeur-guide + hébergement",
      pickUpTime: "Tanger",
      duration: "11 jours / 10 nuits",
      highlights: [
        "Chefchaouen et les cascades d'Akchour",
        "La médina de Fès et les souks de Marrakech",
        "Deux nuits à Merzouga avec trek à dos de chameau",
        "Aït Ben Haddou et le Haut Atlas",
      ],
    },
    "fes-desert-marrakech-10-nights": {
      name: "Explorez le Maroc en 10 nuits – Fès, désert et Marrakech",
      shortDescription: "Un voyage privé de Fès à Marrakech, à travers Chefchaouen, le Sahara, les gorges du Dadès et Aït Ben Haddou.",
      description: "Découvrez le Maroc des ruelles bleues de Chefchaouen et de l'ancienne médina de Fès jusqu'au Sahara, aux gorges du Dadès, à Aït Ben Haddou et à Marrakech.",
      inclusions: "Transport + guide + hôtels, riad et campement",
      pickUpTime: "Fès",
      duration: "11 jours / 10 nuits",
      highlights: ["Villes impériales : médina de Fès et souks de Marrakech", "Perle bleue : Chefchaouen et cascades d'Akchour", "Expérience saharienne : trek à dos de chameau et deux nuits dans le désert", "Sites UNESCO : Aït Ben Haddou et médinas historiques", "Paysages grandioses : Haut Atlas, gorges du Todra et du Dadès", "Jardins, hammams traditionnels et artisanat marocain"],
    },
    "casablanca-morocco-journey": {
      name: "Voyage marocain de 10 jours – Départ et arrivée à Casablanca 🌞",
      shortDescription: "Un voyage privé au départ et à l'arrivée de Casablanca, entre Chefchaouen, Fès, le Sahara, les gorges du Todra, Aït Ben Haddou et Marrakech.",
      description: "De Casablanca aux villes bleues des montagnes, aux médinas impériales, aux dunes du Sahara, aux gorges grandioses et à Marrakech, avant de retrouver Casablanca.",
      inclusions: "Transport + guide + hôtels, riad et campement",
      pickUpTime: "Casablanca",
      duration: "10 jours / 9 nuits",
      highlights: ["Casablanca et la mosquée Hassan II", "Chefchaouen et les cascades d'Akchour", "Médina de Fès, souks et ateliers d'artisans", "Trek à chameau et camp de luxe dans le Sahara", "Gorges du Todra et traversée du Haut Atlas", "Aït Ben Haddou et jardins de Marrakech"],
    },
  },
  ar: {
    "private-local-guide-marrakech": {
      name: "مرشد محلي خاص في مراكش",
      shortDescription:
        "اكتشف المدينة العتيقة والأسواق والأماكن الخفية في مراكش مع مرشد محلي خاص وُلد ونشأ فيها. نصف يوم أو يوم كامل، وبعدة لغات.",
      description:
        "اكتشف مراكش برفقة مرشد محلي خاص وخبير وُلد ونشأ في المدينة. تعرّف على المدينة القديمة والأسواق والتاريخ والثقافة والمأكولات ضمن برنامج مرن يناسبك. اختر جولة لنصف يوم أو ليوم كامل، تركز بالكامل على مراكش.",
      inclusions: "مرشد محلي خاص في مراكش",
      groupPriceLabel: "نصف يوم",
      privatePriceLabel: "يوم كامل",
      pickUpTime: "مراكش",
      duration: "نصف يوم / يوم كامل",
      highlights: [
        "مرشد محلي خبير وُلد ونشأ في مراكش",
        "مرشد يتحدث الإنجليزية والفرنسية والإسبانية والعربية وغيرها",
        "معرفة عميقة بالمدينة القديمة والأسواق والتاريخ والثقافة والمأكولات",
        "برنامج مرن لنصف يوم أو يوم كامل",
        "مراكش فقط، دون رحلات متعددة الأيام أو مدن أخرى",
      ],
    },
    "agafay-desert": {
      name: "صحراء أغافي",
      shortDescription:
        "رحلة إلى صحراء أغافي من مراكش: كواد، أو ركوب الجمال، أو مسبح، أو عشاء مع عرض حي تحت النجوم، مع النقل من الفندق أو الرياض.",
      description:
        "على مسافة قصيرة من مراكش، تقدم صحراء أغافي الصخرية تجربة رائعة وأنشطة متنوعة. اركب الجمال وسط مناظر الصحراء الحجرية، وعش إثارة الكواد على المسارات الوعرة، ثم استمتع بالمسبح أو بعشاء تقليدي وعرض حي تحت النجوم.",
      inclusions: "النقل + النشاط",
      pickUpTime: "9 صباحًا / 2 بعد الزوال / 3 بعد الزوال",
      duration: "نصف يوم / يوم كامل",
      highlights: [
        "اختر باقة أغافي التي تناسبك",
        "المسبح والأكل وسط الصحراء",
        "كواد وجمال وعرض مسائي",
        "أوقات انطلاق مرنة طوال اليوم",
      ],
      options: [
        { title: "النقل + كواد + جمل + مسبح + عشاء وعرض", inclusions: "كواد، ركوب الجمل، دخول المسبح، عشاء وعرض", groupPrice: "50 €", privatePrice: "180 €", pickUpTime: "3 بعد الزوال" },
        { title: "النقل + كواد + مسبح + عشاء وعرض", inclusions: "كواد، دخول المسبح، عشاء وعرض", groupPrice: "45 €", privatePrice: "160 €", pickUpTime: "3 بعد الزوال" },
        { title: "النقل + جمل + مسبح + عشاء وعرض", inclusions: "ركوب الجمل، دخول المسبح، عشاء وعرض", groupPrice: "40 €", privatePrice: "130 €", pickUpTime: "3 بعد الزوال" },
        { title: "النقل + مسبح + غداء", inclusions: "دخول المسبح والغداء", groupPrice: "55 €", privatePrice: "130 €", pickUpTime: "9 صباحًا" },
        { title: "النقل + مسبح + عشاء وعرض", inclusions: "دخول المسبح، عشاء وعرض", groupPrice: "35 €", privatePrice: "130 €", pickUpTime: "3 بعد الزوال" },
        { title: "النقل + كواد لمدة ساعتين", inclusions: "مغامرة كواد لمدة ساعتين", groupPrice: "45 €", privatePrice: "140 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
        { title: "النقل + جمل لمدة ساعة", inclusions: "جولة على الجمل لمدة ساعة", groupPrice: "30 €", privatePrice: "90 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
      ],
    },
    palmeraie: {
      name: "واحة النخيل بمراكش",
      shortDescription:
        "نصف يوم في واحة النخيل بمراكش: اختر بين الكواد، وركوب الجمال، والباغي، وركوب الخيل، مع النقل من الفندق أو الرياض.",
      description:
        "اكتشف واحة النخيل (Palmeraie) الشاسعة على أبواب مراكش في مغامرة لنصف يوم. اختر بين الكواد والباغي وركوب الجمال وسط النخيل أو ركوب الخيل على مسارات مظللة. مزيج مثالي من الإثارة وجمال الطبيعة على بعد خطوات من المدينة.",
      inclusions: "النقل + النشاط",
      pickUpTime: "9:00 / 14:00",
      duration: "نصف يوم",
      highlights: [
        "كواد وجمال وسط النخيل",
        "الباغي وركوب الخيل متاحان أيضًا",
        "انطلاق مرن صباحًا أو بعد الزوال",
        "إثارة وطبيعة في رحلة واحدة",
      ],
      options: [
        { title: "النقل + كواد ساعتان + جمل ساعة", inclusions: "كواد لمدة ساعتين + جمل لمدة ساعة", groupPrice: "40 €", privatePrice: "90 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
        { title: "النقل + كواد ساعتان", inclusions: "جولة كواد لمدة ساعتين", groupPrice: "35 €", privatePrice: "80 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
        { title: "النقل + جمل ساعة", inclusions: "جولة على الجمل لمدة ساعة", groupPrice: "30 €", privatePrice: "50 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
        { title: "النقل + كواد ساعتان + حصان ساعة", inclusions: "كواد لمدة ساعتين + ركوب الخيل لمدة ساعة", groupPrice: "60 €", privatePrice: "130 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
        { title: "النقل + حصان ساعة", inclusions: "ركوب الخيل لمدة ساعة", groupPrice: "40 €", privatePrice: "85 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
        { title: "النقل + باغي ساعتان", inclusions: "جولة باغي لمدة ساعتين", groupPrice: "50 €", privatePrice: "110 €", pickUpTime: "9 صباحًا / 2 بعد الزوال" },
      ],
    },
    "hot-air-balloon": {
      name: "المنطاد (بالون الهواء الساخن)",
      shortDescription:
        "رحلة بالمنطاد في مراكش عند شروق الشمس فوق السهول والقرى الأمازيغية، مع إطلالة على جبال الأطلس وفطور أمازيغي تقليدي.",
      description:
        "عش سحر رحلة بالمنطاد عند شروق الشمس فوق سهول واحة النخيل والقرى الأمازيغية التقليدية. استمتع بإطلالات بانورامية خلابة على جبال الأطلس والضوء الذهبي يغمر المكان. وبعد الهبوط، ينتظرك فطور أمازيغي تقليدي في قلب الريف.",
      inclusions: "النقل + المنطاد + الفطور",
      pickUpTime: "5:00 صباحًا",
      duration: "نصف يوم",
      highlights: [
        "رحلة بالمنطاد عند شروق الشمس",
        "مشاهدة واحة النخيل والقرى الأمازيغية من الجو",
        "بانوراما جبال الأطلس",
        "فطور أمازيغي تقليدي",
      ],
    },
    "ouzoud-waterfalls": {
      name: "شلالات أوزود",
      shortDescription:
        "يوم في شلالات أوزود: 3 ساعات من الطريق الجميلة، ومشي مع مرشد بجانب شلالات بارتفاع 110 أمتار، وقرود برية، وجولة قارب اختيارية.",
      description:
        "اعبر الريف المغربي في طريق بانورامية مدتها 3 ساعات إلى شلالات أوزود الرائعة، وهي الأعلى في شمال إفريقيا بارتفاع 110 أمتار. امشِ مع مرشد على طول الشلالات، وشاهد قرود المكاك البربري في بيئتها الطبيعية، وخذ جولة اختيارية بالقارب أسفل الشلالات، وتناول الغداء أمام منظر خلاب.",
      inclusions: "النقل",
      pickUpTime: "8:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "شلالات بارتفاع 110 أمتار",
        "قرود المكاك البربري في الطبيعة",
        "مشي مع مرشد على طول الشلالات",
        "قارب اختياري وغداء مع إطلالة",
      ],
    },
    "ourika-valley": {
      name: "وادي أوريكا",
      shortDescription:
        "زر بيتًا أمازيغيًا وسوقًا محليًا، وامشِ إلى الشلالات السبع، واسترخِ على ضفة النهر في وادي أوريكا بجبال الأطلس قرب مراكش.",
      description:
        "اهرب من صخب المدينة إلى وادي أوريكا الجميل في جبال الأطلس. زر البيوت الأمازيغية التقليدية لتتعرف على الحياة المحلية، وتجول في الأسواق الأسبوعية النابضة بالحياة، وامشِ إلى الشلالات السبع، ثم استرخِ على ضفة النهر وسط الجبال.",
      inclusions: "النقل + المرشد",
      pickUpTime: "9:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "زيارة البيوت الأمازيغية التقليدية",
        "السوق الأسبوعي المحلي",
        "المشي إلى الشلالات السبع",
        "الاسترخاء على ضفة النهر",
      ],
    },
    essaouira: {
      name: "الصويرة",
      shortDescription:
        "يوم على ساحل الأطلسي: تعاونية لزيت الأركان، ووقت حر في المدينة العتيقة وعلى أسوار الصويرة، وسمك طازج أمام البحر.",
      description:
        "انطلق إلى ساحل الأطلسي لقضاء يوم في الصويرة، المدينة الساحرة ذات الأسوار. توقف في الطريق عند تعاونيات زيت الأركان لترى كيف يُصنع هذا الزيت المغربي الشهير، ثم تجول بحرية في المدينة العتيقة المصنفة لدى اليونسكو وعلى أسوارها التاريخية، وتذوق السمك وفواكه البحر الطازجة أمام البحر.",
      inclusions: "النقل",
      pickUpTime: "8:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "زيارة تعاونيات زيت الأركان",
        "وقت حر في المدينة العتيقة وعلى الأسوار",
        "سمك وفواكه بحر طازجة أمام البحر",
        "مناظر ساحل الأطلسي",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "ورزازات وآيت بن حدو",
      shortDescription:
        "طريق بانورامية عبر ممر تيزي ن تيشكا، وزيارة مع مرشد لقصبة آيت بن حدو المصنفة لدى اليونسكو، ثم قصبة تاوريرت أو استوديوهات السينما.",
      description:
        "اعبر ممر تيزي ن تيشكا المهيب لتصل إلى قصبة آيت بن حدو الشهيرة، المصنفة ضمن التراث العالمي لليونسكو والتي صُوّرت فيها أفلام كثيرة. اكتشف مع مرشد هذه القلعة الطينية القديمة، ثم زر قصبة تاوريرت التاريخية أو استوديوهات السينما الشهيرة في ورزازات، هوليوود إفريقيا.",
      inclusions: "النقل + المرشد",
      pickUpTime: "7:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "الطريق البانورامية عبر ممر تيزي ن تيشكا",
        "زيارة قصبة آيت بن حدو مع مرشد",
        "زيارة قصبة تاوريرت",
        "استوديوهات السينما في ورزازات",
      ],
    },
    imlil: {
      name: "إمليل (جبال الأطلس)",
      shortDescription:
        "يوم في قرية أمازيغية عند سفح جبل توبقال: مشي سهل أو جولة على ظهر البغل، ثم غداء تقليدي في بيت عائلة محلية قرب مراكش.",
      description:
        "اكتشف إمليل، القرية الأمازيغية الجميلة عند سفح جبل توبقال، أعلى قمة في شمال إفريقيا. استمتع بمشي سهل أو بجولة على ظهر البغل بين أشجار الجوز والمسالك الجبلية، وعش كرم الضيافة الأمازيغية مع غداء تقليدي في بيت عائلة محلية.",
      inclusions: "النقل + المرشد + الغداء",
      pickUpTime: "9:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "قرية أمازيغية عند سفح جبل توبقال",
        "مشي سهل أو جولة على ظهر البغل",
        "غداء تقليدي مع عائلة محلية",
        "مناظر رائعة لجبال الأطلس",
      ],
    },
    "cooking-class": {
      name: "درس الطبخ المغربي",
      shortDescription:
        "درس طبخ في مراكش: اشترِ المكونات الطازجة من السوق، ثم حضّر الطاجين والكسكس والشاي بالنعناع في بيت عائلة محلية.",
      description:
        "اكتشف المطبخ المغربي في درس عملي. ابدأ من السوق المحلي لشراء المكونات الطازجة مع مضيفك، ثم تعلّم تحضير الأطباق التقليدية (الطاجين والكسكس والشاي بالنعناع) في بيت عائلة محلية. تجربة ثقافية لذيذة.",
      inclusions: "التسوق + الدرس + الأكل",
      pickUpTime: "10:00 صباحًا",
      duration: "نصف يوم",
      highlights: [
        "شراء المكونات الطازجة من السوق",
        "تحضير الطاجين والكسكس بنفسك",
        "فن تحضير الشاي المغربي بالنعناع",
        "الطبخ مع عائلة محلية في بيتها",
      ],
    },
    "chez-ali": {
      name: "عشاء وعرض Chez Ali",
      shortDescription:
        "سهرة في Chez Ali قرب مراكش: عشاء مغربي تحت الخيام الكبيرة، وفرق فلكلورية، وموسيقى كناوة، وعرض الفروسية التقليدية «التبوريدة».",
      description:
        "عش سهرة لا تُنسى في Chez Ali، وهو فضاء رائع للعشاء والعروض خارج مراكش. تذوق أطباق المطبخ المغربي التقليدي تحت خيام كبيرة مزينة، ثم استمتع بعرض حي يجمع الفرق الفلكلورية وموسيقى كناوة وعرض الفروسية المثير «التبوريدة» (الفانتازيا).",
      inclusions: "النقل + العشاء + العرض",
      pickUpTime: "8:00 مساءً",
      duration: "سهرة",
      highlights: [
        "عشاء مغربي تحت الخيام التقليدية",
        "فرق فلكلورية",
        "موسيقى كناوة",
        "عرض الفروسية «التبوريدة»",
      ],
    },
    "desert-chegaga": {
      name: "صحراء شكاكة (3 أيام / ليلتان)",
      shortDescription:
        "3 أيام وليلتان عبر تيزي ن تيشكا وأكدز ووادي درعة ومحاميد الغزلان، مع المبيت في دار ضيافة ومخيم صحراوي وموسيقى الرحّل.",
      description:
        "انطلق في مغامرة صحراوية من 3 أيام وليلتين عبر جنوب المغرب. اعبر ممر تيزي ن تيشكا، وزر أكدز ووادي درعة الأخضر، ثم صل إلى كثبان محاميد الغزلان وعد عبر طريق فم زكيد الهادئة. تبيت في دار ضيافة مريحة ثم في مخيم صحراوي، مع ركوب الجمال وموسيقى الرحّل حول النار.",
      inclusions: "النقل + المرشد + الجمل + الفندق/المخيم (العشاء + الفطور)",
      pickUpTime: "7:00 صباحًا",
      duration: "3 أيام / ليلتان",
      highlights: [
        "تيزي ن تيشكا وأكدز ووادي درعة",
        "كثبان محاميد الغزلان وطريق فم زكيد",
        "المبيت في دار ضيافة ومخيم صحراوي",
        "ركوب الجمال وموسيقى الرحّل",
      ],
    },
    "desert-merzouga": {
      name: "صحراء مرزوكة (3 أيام / ليلتان)",
      shortDescription:
        "رحلة 3 أيام عبر مضايق دادس وتودرا إلى كثبان عرق الشبي، مع ركوب الجمال والمبيت في مخيم صحراوي تحت النجوم قرب مرزوكة.",
      description:
        "اكتشف بعضًا من أروع مناظر المغرب في هذه الرحلة من 3 أيام وليلتين. اعبر مضايق دادس ومضايق تودرا الشاهقة، ثم صل إلى كثبان عرق الشبي الذهبية قرب مرزوكة. اركب الجمال نحو قلب الصحراء واقضِ الليلة في مخيم تحت النجوم.",
      inclusions: "النقل + المرشد + الجمل + الفندق/المخيم (العشاء + الفطور)",
      pickUpTime: "7:00 صباحًا",
      duration: "3 أيام / ليلتان",
      highlights: [
        "مضايق دادس ومضايق تودرا",
        "كثبان عرق الشبي الذهبية",
        "رحلة على ظهر الجمال في الصحراء",
        "ليلة في مخيم صحراوي تحت النجوم",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "من الشمال إلى الجنوب: اكتشاف المغرب في 11 يومًا",
      shortDescription:
        "رحلة خاصة من 11 يومًا من طنجة إلى مراكش عبر شفشاون وفاس وكثبان مرزوكة في الصحراء الكبرى ووادي دادس وقصر آيت بن حدو.",
      description:
        "من سحر طنجة المتوسطي إلى كثبان الصحراء الذهبية وشوارع مراكش النابضة بالحياة، اكتشف المغرب بإيقاع متوازن ومدروس، مع نقل خاص ومرشدين محليين ورحلة على ظهر الجمل وليلتين في منطقة مرزوكة.",
      inclusions: "نقل خاص + سائق ومرشد + إقامة",
      pickUpTime: "طنجة",
      duration: "11 يومًا / 10 ليالٍ",
      highlights: [
        "شفشاون وشلالات أقشور",
        "مدينة فاس العتيقة وأسواق مراكش",
        "ليلتان في مرزوكة مع رحلة على ظهر الجمل",
        "آيت بن حدّو وجبال الأطلس الكبير",
      ],
    },
    "fes-desert-marrakech-10-nights": {
      name: "اكتشف المغرب في 10 ليالٍ – فاس والصحراء ومراكش",
      shortDescription: "رحلة خاصة من فاس عبر شفشاون والصحراء ومضايق دادس وآيت بن حدّو وصولًا إلى مراكش.",
      description: "اكتشف المغرب من أزقة شفشاون الزرقاء ومدينة فاس العتيقة إلى الصحراء ومضايق دادس وآيت بن حدّو ومراكش.",
      inclusions: "النقل + المرشد + إقامة في الفنادق والرياض والمخيم",
      pickUpTime: "فاس",
      duration: "11 يومًا / 10 ليالٍ",
      highlights: ["المدن الإمبراطورية: مدينة فاس العتيقة وأسواق مراكش", "اللؤلؤة الزرقاء: شفشاون وشلالات أقشور", "تجربة الصحراء: ركوب الجمال وليلتان في الصحراء", "مواقع اليونسكو: آيت بن حدّو والمدن العتيقة", "مناظر مهيبة: جبال الأطلس ومضايق تودرا ودادس", "الحدائق والحمّامات التقليدية والحرف المغربية"],
    },
    "casablanca-morocco-journey": {
      name: "رحلة مغربية لمدة 10 أيام – البداية والنهاية في الدار البيضاء 🌞",
      shortDescription: "رحلة خاصة تبدأ وتنتهي في الدار البيضاء، مرورًا بشفشاون وفاس والصحراء ومضايق تودرا وآيت بن حدّو ومراكش.",
      description: "من الدار البيضاء إلى المدن الجبلية الزرقاء والمدن العتيقة الإمبراطورية وكثبان الصحراء والمضايق الساحرة ومراكش، ثم العودة إلى الدار البيضاء.",
      inclusions: "النقل + المرشد + الإقامة في الفنادق والرياض والمخيم",
      pickUpTime: "الدار البيضاء",
      duration: "10 أيام / 9 ليالٍ",
      highlights: ["معالم الدار البيضاء ومسجد الحسن الثاني", "شفشاون وشلالات أقشور", "مدينة فاس العتيقة والأسواق وورش الحرف", "ركوب الجمال ومخيم فاخر في الصحراء", "مضايق تودرا وعبور الأطلس الكبير", "آيت بن حدّو وحدائق مراكش"],
    },
  },
  es: {
    "private-local-guide-marrakech": {
      name: "Guía local privado en Marrakech",
      shortDescription:
        "Descubre la medina, los zocos y los rincones ocultos de Marrakech con un guía privado nacido en la ciudad. Medio día o día completo, en varios idiomas.",
      description:
        "Descubre Marrakech con un guía local privado, experto y nacido en la ciudad. Explora la medina, los zocos, la historia, la cultura y la gastronomía con un itinerario flexible y personalizado. Elige una experiencia de medio día o día completo, centrada exclusivamente en Marrakech.",
      inclusions: "Guía local privado en Marrakech",
      groupPriceLabel: "Medio día",
      privatePriceLabel: "Día completo",
      pickUpTime: "Marrakech",
      duration: "Medio día / Día completo",
      highlights: [
        "Guía local experto, nacido y criado en Marrakech",
        "Guía multilingüe: inglés, francés, español, árabe y más",
        "Amplio conocimiento de la medina, los zocos, la historia, la cultura y la gastronomía",
        "Itinerario flexible de medio día o día completo",
        "Solo Marrakech, sin viajes de varios días ni otras ciudades",
      ],
    },
    "agafay-desert": {
      name: "Desierto de Agafay",
      shortDescription:
        "Excursión al desierto de Agafay desde Marrakech: quad, paseo en camello, piscina o cena con espectáculo bajo las estrellas, con transporte incluido.",
      description:
        "A poca distancia de Marrakech, el rocoso desierto de Agafay ofrece una escapada fascinante con muchas actividades. Pasea en camello por un paisaje de piedra, siente la emoción del quad sobre terreno accidentado y disfruta de la piscina o de una cena tradicional con espectáculo en vivo bajo las estrellas.",
      inclusions: "Transporte + actividad",
      pickUpTime: "9:00 / 14:00 / 15:00",
      duration: "Media jornada / jornada completa",
      highlights: [
        "Elige el paquete de Agafay que prefieras",
        "Piscina y comidas en el desierto",
        "Quad, camello y espectáculo nocturno",
        "Horarios de recogida flexibles durante todo el día",
      ],
      options: [
        { title: "Transporte + Quad + Camello + piscina + cena y espectáculo", inclusions: "Paseo en quad, paseo en camello, acceso a la piscina, cena y espectáculo", groupPrice: "50 €", privatePrice: "180 €", pickUpTime: "15:00" },
        { title: "Transporte + Quad + piscina + cena y espectáculo", inclusions: "Quad, acceso a la piscina, cena y espectáculo", groupPrice: "45 €", privatePrice: "160 €", pickUpTime: "15:00" },
        { title: "Transporte + Camello + piscina + cena y espectáculo", inclusions: "Paseo en camello, acceso a la piscina, cena y espectáculo", groupPrice: "40 €", privatePrice: "130 €", pickUpTime: "15:00" },
        { title: "Transporte + piscina y almuerzo", inclusions: "Acceso a la piscina y almuerzo", groupPrice: "55 €", privatePrice: "130 €", pickUpTime: "9:00" },
        { title: "Transporte + piscina + cena y espectáculo", inclusions: "Acceso a la piscina, cena y espectáculo", groupPrice: "35 €", privatePrice: "130 €", pickUpTime: "15:00" },
        { title: "Transporte + quad 2h", inclusions: "Aventura en quad de 2 horas", groupPrice: "45 €", privatePrice: "140 €", pickUpTime: "9:00 / 14:00" },
        { title: "Transporte + camello 1h", inclusions: "Paseo en camello de 1 hora", groupPrice: "30 €", privatePrice: "90 €", pickUpTime: "9:00 / 14:00" },
      ],
    },
    palmeraie: {
      name: "Palmeral de Marrakech",
      shortDescription:
        "Aventura de media jornada en el palmeral de Marrakech: elige entre quad, paseo en camello, buggy o caballo, con transporte desde tu hotel o riad.",
      description:
        "Explora la Palmeraie, el gran palmeral de Marrakech, en una aventura de media jornada. Elige entre quad, buggy, paseo en camello entre las palmeras o paseo a caballo por senderos con sombra. Una mezcla perfecta de adrenalina y naturaleza a las puertas de la ciudad.",
      inclusions: "Transporte + actividad",
      pickUpTime: "9:00 / 14:00",
      duration: "Media jornada",
      highlights: [
        "Quad y camello en el palmeral",
        "También en buggy o a caballo",
        "Salidas flexibles por la mañana o por la tarde",
        "Emoción y naturaleza en una sola excursión",
      ],
      options: [
        { title: "Transporte + Quad 2H + Camello 1H", inclusions: "Quad 2h + camello 1h", groupPrice: "40 €", privatePrice: "90 €", pickUpTime: "9:00 / 14:00" },
        { title: "Transporte + Quad 2H", inclusions: "Paseo en quad 2h", groupPrice: "35 €", privatePrice: "80 €", pickUpTime: "9:00 / 14:00" },
        { title: "Transporte + Camello 1H", inclusions: "Paseo en camello 1h", groupPrice: "30 €", privatePrice: "50 €", pickUpTime: "9:00 / 14:00" },
        { title: "Transporte + Quad 2H + Caballo 1H", inclusions: "Quad 2h + paseo a caballo 1h", groupPrice: "60 €", privatePrice: "130 €", pickUpTime: "9:00 / 14:00" },
        { title: "Transporte + Caballo 1h", inclusions: "Paseo a caballo 1h", groupPrice: "40 €", privatePrice: "85 €", pickUpTime: "9:00 / 14:00" },
        { title: "Transporte + Buggy 2h", inclusions: "Aventura en buggy 2h", groupPrice: "50 €", privatePrice: "110 €", pickUpTime: "9:00 / 14:00" },
      ],
    },
    "hot-air-balloon": {
      name: "Globo aerostático",
      shortDescription:
        "Vuelo en globo en Marrakech al amanecer, sobre las llanuras y los pueblos bereberes, con vistas al Atlas y un desayuno bereber tradicional.",
      description:
        "Disfruta de la magia de un vuelo en globo al amanecer sobre las llanuras del palmeral y los pueblos bereberes tradicionales. Contempla unas vistas panorámicas impresionantes del Atlas mientras la luz dorada ilumina el paisaje. Después de aterrizar, te espera un desayuno bereber tradicional en plena naturaleza.",
      inclusions: "Transporte + globo + desayuno",
      pickUpTime: "5:00",
      duration: "Media jornada",
      highlights: [
        "Vuelo en globo al amanecer",
        "Vistas aéreas del palmeral y de los pueblos bereberes",
        "Panorama del Atlas",
        "Desayuno bereber tradicional",
      ],
    },
    "ouzoud-waterfalls": {
      name: "Cascadas de Ouzoud",
      shortDescription:
        "Un día en las cascadas de Ouzoud: 3 horas de ruta panorámica, caminata guiada junto a saltos de 110 m, monos en libertad y paseo en barca opcional.",
      description:
        "Cruza el campo marroquí en una ruta panorámica de 3 horas hasta las magníficas cascadas de Ouzoud, las más altas del norte de África, con 110 metros. Haz una caminata guiada junto a los saltos de agua, observa los macacos de Berbería en su hábitat natural, da un paseo opcional en barca al pie de las cascadas y almuerza con vistas espectaculares.",
      inclusions: "Transporte",
      pickUpTime: "8:00",
      duration: "Jornada completa",
      highlights: [
        "Cascadas de 110 metros",
        "Macacos de Berbería en libertad",
        "Caminata guiada junto a las cascadas",
        "Barca opcional y almuerzo con vistas",
      ],
    },
    "ourika-valley": {
      name: "Valle de Ourika",
      shortDescription:
        "Visita una casa bereber y un mercado local, camina hasta las siete cascadas y relájate junto al río en el valle de Ourika, cerca de Marrakech.",
      description:
        "Escápate al precioso valle de Ourika, en las montañas del Atlas. Visita casas bereberes tradicionales para conocer la vida local, recorre los animados mercados semanales, camina hasta las siete cascadas y relájate junto al río, rodeado de montañas.",
      inclusions: "Transporte + guía",
      pickUpTime: "9:00",
      duration: "Jornada completa",
      highlights: [
        "Visita a casas bereberes tradicionales",
        "Mercado local semanal",
        "Caminata hasta las siete cascadas",
        "Descanso junto al río",
      ],
    },
    essaouira: {
      name: "Essaouira",
      shortDescription:
        "Un día en la costa atlántica: cooperativa de aceite de argán, tiempo libre en la medina y las murallas de Essaouira, y pescado fresco junto al mar.",
      description:
        "Viaja a la costa atlántica para pasar el día en la encantadora ciudad amurallada de Essaouira. Por el camino, visita cooperativas de aceite de argán para ver cómo se elabora el famoso aceite marroquí; después, recorre a tu aire la medina, Patrimonio de la Humanidad, y sus murallas históricas, y disfruta de pescado y marisco frescos junto al mar.",
      inclusions: "Transporte",
      pickUpTime: "8:00",
      duration: "Jornada completa",
      highlights: [
        "Visita a cooperativas de aceite de argán",
        "Tiempo libre en la medina UNESCO y las murallas",
        "Pescado y marisco junto al mar",
        "Paisajes de la costa atlántica",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "Ouarzazate y Ait Ben Haddou",
      shortDescription:
        "Ruta panorámica por el puerto de Tizi n'Tichka, visita guiada a la kasbah de Ait Ben Haddou (UNESCO) y kasbah Taourirt o estudios de cine.",
      description:
        "Cruza el espectacular puerto de Tizi n'Tichka hasta la icónica kasbah de Ait Ben Haddou, Patrimonio de la Humanidad de la UNESCO y escenario de muchas películas. Haz una visita guiada a esta antigua fortaleza de adobe y continúa con la histórica kasbah Taourirt o los famosos estudios de cine de Ouarzazate, el Hollywood de África.",
      inclusions: "Transporte + guía",
      pickUpTime: "7:00",
      duration: "Jornada completa",
      highlights: [
        "Ruta panorámica por el puerto de Tizi n'Tichka",
        "Visita guiada a la kasbah de Ait Ben Haddou",
        "Visita a la kasbah Taourirt",
        "Estudios de cine de Ouarzazate",
      ],
    },
    imlil: {
      name: "Imlil (Atlas)",
      shortDescription:
        "Un día en un pueblo bereber al pie del monte Toubkal: caminata fácil o paseo en mula y almuerzo tradicional en casa de una familia local.",
      description:
        "Escápate a Imlil, un pintoresco pueblo bereber al pie del monte Toubkal, la montaña más alta del norte de África. Disfruta de una caminata fácil o de un paseo en mula entre nogales y senderos de montaña, y conoce la auténtica hospitalidad bereber con un almuerzo tradicional en casa de una familia local.",
      inclusions: "Transporte + guía + almuerzo",
      pickUpTime: "9:00",
      duration: "Jornada completa",
      highlights: [
        "Pueblo bereber al pie del monte Toubkal",
        "Caminata fácil o paseo en mula",
        "Almuerzo tradicional con una familia local",
        "Paisajes impresionantes del Atlas",
      ],
    },
    "cooking-class": {
      name: "Clase de cocina",
      shortDescription:
        "Clase de cocina en Marrakech: compra productos frescos en el mercado y prepara tajín, cuscús y té con menta en casa de una familia local.",
      description:
        "Sumérgete en la cocina marroquí con una clase práctica. Empieza en el mercado local, donde comprarás productos frescos con tu anfitrión, y aprende a preparar platos tradicionales (tajín, cuscús y té con menta) en casa de una familia local. Una experiencia cultural deliciosa.",
      inclusions: "Compra + clase + comida",
      pickUpTime: "10:00",
      duration: "Media jornada",
      highlights: [
        "Compra de productos frescos en el mercado",
        "Preparación de tajín y cuscús",
        "El arte del té con menta marroquí",
        "Cocina con una familia local en su casa",
      ],
    },
    "chez-ali": {
      name: "Cena espectáculo Chez Ali",
      shortDescription:
        "Noche en Chez Ali, cerca de Marrakech: cena marroquí bajo grandes jaimas, folclore, músicos gnawa y el espectáculo ecuestre de la fantasía.",
      description:
        "Vive una noche inolvidable en Chez Ali, un espectacular recinto de cena con espectáculo a las afueras de Marrakech. Disfruta de la cocina marroquí tradicional bajo grandes jaimas decoradas y, después, de un vibrante espectáculo con folclore, músicos gnawa y la emocionante fantasía a caballo.",
      inclusions: "Transporte + cena y espectáculo",
      pickUpTime: "20:00",
      duration: "Noche",
      highlights: [
        "Cena marroquí bajo jaimas tradicionales",
        "Actuaciones folclóricas",
        "Músicos gnawa",
        "Fantasía: espectáculo ecuestre",
      ],
    },
    "desert-chegaga": {
      name: "Desierto de Chegaga (3 días / 2 noches)",
      shortDescription:
        "3 días y 2 noches por Tizi n'Tichka, Agdz, el valle del Draa y M'hamid: noche en casa de huéspedes, campamento en el desierto y música nómada.",
      description:
        "Embárcate en una aventura de 3 días y 2 noches por el sur de Marruecos. Cruza el puerto de Tizi n'Tichka, visita Agdz y el verde valle del Draa, llega a las dunas de M'hamid y regresa por la remota carretera de Foum Zguid. Dormirás en una cómoda casa de huéspedes y en un campamento del desierto, con paseo en camello y música nómada alrededor de la hoguera.",
      inclusions: "Transporte + guía + camello + hotel/campamento (cena + desayuno)",
      pickUpTime: "7:00",
      duration: "3 días / 2 noches",
      highlights: [
        "Tizi n'Tichka, Agdz y valle del Draa",
        "Dunas de M'hamid y carretera de Foum Zguid",
        "Noches en casa de huéspedes y campamento del desierto",
        "Paseo en camello y música nómada",
      ],
    },
    "desert-merzouga": {
      name: "Desierto de Merzouga (3 días / 2 noches)",
      shortDescription:
        "Viaje de 3 días por las gargantas del Dades y del Todra hasta las dunas de Erg Chebbi, con paseo en camello y noche en un campamento del desierto.",
      description:
        "Recorre algunos de los paisajes más espectaculares de Marruecos en este viaje de 3 días y 2 noches. Atraviesa las gargantas del Dades y del Todra y llega a las dunas doradas de Erg Chebbi, cerca de Merzouga. Adéntrate en el Sáhara en camello y pasa la noche en un campamento bajo las estrellas.",
      inclusions: "Transporte + guía + camello + hotel/campamento (cena + desayuno)",
      pickUpTime: "7:00",
      duration: "3 días / 2 noches",
      highlights: [
        "Gargantas del Dades y del Todra",
        "Dunas doradas de Erg Chebbi",
        "Paseo en camello por el Sáhara",
        "Noche en un campamento bajo las estrellas",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "Del norte al sur: el descubrimiento definitivo de Marruecos en 11 días",
      shortDescription:
        "Un viaje privado de 11 días de Tánger a Marrakech por Chefchaouen, Fez, las dunas de Merzouga en el Sáhara, el Dades y Ait Ben Haddou.",
      description:
        "Desde el encanto mediterráneo de Tánger hasta las dunas doradas del Sáhara y las calles llenas de vida de Marrakech, descubre Marruecos a un ritmo cuidadosamente equilibrado, con transporte privado, guías locales, paseo en camello y dos noches en la zona de Merzouga.",
      inclusions: "Transporte privado + conductor-guía + alojamiento",
      pickUpTime: "Tánger",
      duration: "11 días / 10 noches",
      highlights: [
        "Chefchaouen y las cascadas de Akchour",
        "La medina de Fez y los zocos de Marrakech",
        "Dos noches en Merzouga con paseo en camello",
        "Ait Ben Haddou y el Alto Atlas",
      ],
    },
    "fes-desert-marrakech-10-nights": {
      name: "Explora Marruecos en 10 noches – Fez, desierto y Marrakech",
      shortDescription: "Un viaje privado desde Fez por Chefchaouen, el Sáhara, las gargantas del Dades y Ait Ben Haddou hasta Marrakech.",
      description: "Descubre Marruecos desde las calles azules de Chefchaouen y la antigua medina de Fez hasta el Sáhara, las gargantas del Dades, Ait Ben Haddou y Marrakech.",
      inclusions: "Transporte + guía + alojamiento en hoteles, riad y campamento",
      pickUpTime: "Fez",
      duration: "11 días / 10 noches",
      highlights: ["Ciudades imperiales: la medina de Fez y los zocos de Marrakech", "La Perla Azul: Chefchaouen y las cascadas de Akchour", "Experiencia sahariana: paseo en camello y dos noches en el desierto", "Patrimonio UNESCO: Ait Ben Haddou y antiguas medinas", "Paisajes espectaculares: Alto Atlas y gargantas del Todra y del Dades", "Jardines, hammams tradicionales y artesanía marroquí"],
    },
    "casablanca-morocco-journey": {
      name: "Viaje marroquí de 10 días – Comienza y termina en Casablanca 🌞",
      shortDescription: "Un viaje privado con salida y llegada en Casablanca, pasando por Chefchaouen, Fez, el Sáhara, las gargantas del Todra, Ait Ben Haddou y Marrakech.",
      description: "De Casablanca a las ciudades azules de las montañas, las medinas imperiales, las dunas del Sáhara, las gargantas y Marrakech, antes de regresar a Casablanca.",
      inclusions: "Transporte + guía + alojamiento en hotel, riad y campamento",
      pickUpTime: "Casablanca",
      duration: "10 días / 9 noches",
      highlights: ["Casablanca y la mezquita Hassan II", "Chefchaouen y las cascadas de Akchour", "Medina de Fez, zocos y talleres artesanos", "Paseo en camello y campamento de lujo en el Sáhara", "Gargantas del Todra y travesía del Alto Atlas", "Ait Ben Haddou y jardines de Marrakech"],
    },
  },
  it: {
    "private-local-guide-marrakech": {
      name: "Guida locale privata a Marrakech",
      shortDescription:
        "Scopri la medina, i souk e gli angoli nascosti di Marrakech con una guida privata nata in città. Mezza giornata o giornata intera, in più lingue.",
      description:
        "Scopri Marrakech con una guida locale privata, esperta, nata e cresciuta in città. Esplora la medina, i souk, la storia, la cultura e la cucina con un itinerario flessibile e personalizzato. Scegli un'esperienza di mezza giornata o giornata intera, interamente dedicata a Marrakech.",
      inclusions: "Guida locale privata a Marrakech",
      groupPriceLabel: "Mezza giornata",
      privatePriceLabel: "Giornata intera",
      pickUpTime: "Marrakech",
      duration: "Mezza giornata / Giornata intera",
      highlights: [
        "Guida locale esperta, nata e cresciuta a Marrakech",
        "Guida multilingue: inglese, francese, spagnolo, arabo e altre lingue",
        "Conoscenza approfondita di medina, souk, storia, cultura e cucina",
        "Itinerario flessibile di mezza giornata o giornata intera",
        "Solo Marrakech, senza tour di più giorni o altre città",
      ],
    },
    "agafay-desert": {
      name: "Deserto di Agafay",
      shortDescription:
        "Escursione nel deserto di Agafay da Marrakech: quad, giro in cammello, piscina o cena con spettacolo sotto le stelle, trasporto incluso.",
      description:
        "A breve distanza da Marrakech, il deserto roccioso di Agafay regala una fuga straordinaria con tante attività. Attraversa in cammello un paesaggio di pietra, prova l'adrenalina del quad su terreni accidentati e goditi la piscina oppure una cena tradizionale con spettacolo dal vivo sotto le stelle.",
      inclusions: "Trasporto + attività",
      pickUpTime: "9:00 / 14:00 / 15:00",
      duration: "Mezza giornata / giornata intera",
      highlights: [
        "Scegli il pacchetto Agafay che preferisci",
        "Piscina e pasti nel deserto",
        "Quad, cammello e spettacolo serale",
        "Orari di partenza flessibili per tutta la giornata",
      ],
      options: [
        { title: "Trasporto + Quad + Cammello + piscina + cena & spettacolo", inclusions: "Giro in quad, giro in cammello, accesso piscina, cena & spettacolo", groupPrice: "50 €", privatePrice: "180 €", pickUpTime: "15:00" },
        { title: "Trasporto + Quad + piscina + cena & spettacolo", inclusions: "Quad, accesso piscina, cena & spettacolo", groupPrice: "45 €", privatePrice: "160 €", pickUpTime: "15:00" },
        { title: "Trasporto + Cammello + piscina + cena & spettacolo", inclusions: "Cammello, accesso piscina, cena & spettacolo", groupPrice: "40 €", privatePrice: "130 €", pickUpTime: "15:00" },
        { title: "Trasporto + piscina & pranzo", inclusions: "Accesso piscina e pranzo", groupPrice: "55 €", privatePrice: "130 €", pickUpTime: "9:00" },
        { title: "Trasporto + piscina + cena & spettacolo", inclusions: "Accesso piscina, cena & spettacolo", groupPrice: "35 €", privatePrice: "130 €", pickUpTime: "15:00" },
        { title: "Trasporto + quad 2h", inclusions: "Avventura quad di 2 ore", groupPrice: "45 €", privatePrice: "140 €", pickUpTime: "9:00 / 14:00" },
        { title: "Trasporto + cammello 1h", inclusions: "Trekking in cammello di 1 ora", groupPrice: "30 €", privatePrice: "90 €", pickUpTime: "9:00 / 14:00" },
      ],
    },
    palmeraie: {
      name: "Palmeto di Marrakech",
      shortDescription:
        "Mezza giornata nel palmeto di Marrakech: scegli tra quad, giro in cammello, buggy o passeggiata a cavallo, con trasporto dal tuo hotel o riad.",
      description:
        "Scopri la Palmeraie, il grande palmeto alle porte di Marrakech, in un'avventura di mezza giornata. Scegli tra quad, buggy, giro in cammello tra le palme o passeggiata a cavallo su sentieri ombreggiati. Il giusto mix di adrenalina e natura, appena fuori città.",
      inclusions: "Trasporto + attività",
      pickUpTime: "9:00 / 14:00",
      duration: "Mezza giornata",
      highlights: [
        "Quad e cammello nel palmeto",
        "Anche in buggy o a cavallo",
        "Partenze flessibili al mattino o al pomeriggio",
        "Adrenalina e natura in una sola escursione",
      ],
      options: [
        { title: "Trasporto + Quad 2H + Cammello 1H", inclusions: "Quad 2h + cammello 1h", groupPrice: "40 €", privatePrice: "90 €", pickUpTime: "9:00 / 14:00" },
        { title: "Trasporto + Quad 2H", inclusions: "Giro in quad 2h", groupPrice: "35 €", privatePrice: "80 €", pickUpTime: "9:00 / 14:00" },
        { title: "Trasporto + Cammello 1H", inclusions: "Trekking in cammello 1h", groupPrice: "30 €", privatePrice: "50 €", pickUpTime: "9:00 / 14:00" },
        { title: "Trasporto + Quad 2H & Cavallo 1H", inclusions: "Quad 2h + giro a cavallo 1h", groupPrice: "60 €", privatePrice: "130 €", pickUpTime: "9:00 / 14:00" },
        { title: "Trasporto + Cavallo 1h", inclusions: "Giro a cavallo 1h", groupPrice: "40 €", privatePrice: "85 €", pickUpTime: "9:00 / 14:00" },
        { title: "Trasporto + Buggy 2h", inclusions: "Avventura buggy 2h", groupPrice: "50 €", privatePrice: "110 €", pickUpTime: "9:00 / 14:00" },
      ],
    },
    "hot-air-balloon": {
      name: "Mongolfiera",
      shortDescription:
        "Volo in mongolfiera a Marrakech all'alba, sopra le pianure e i villaggi berberi, con vista sull'Atlante e colazione berbera tradizionale.",
      description:
        "Vivi la magia di un volo in mongolfiera all'alba sopra le pianure della Palmeraie e i tradizionali villaggi berberi. Ammira panorami mozzafiato sulle montagne dell'Atlante mentre la luce dorata illumina il paesaggio. Dopo l'atterraggio, ti aspetta una colazione berbera tradizionale in mezzo alla campagna.",
      inclusions: "Trasporto + mongolfiera + colazione",
      pickUpTime: "5:00",
      duration: "Mezza giornata",
      highlights: [
        "Volo in mongolfiera all'alba",
        "Vista dall'alto sulla Palmeraie e sui villaggi berberi",
        "Panorama sulle montagne dell'Atlante",
        "Colazione berbera tradizionale",
      ],
    },
    "ouzoud-waterfalls": {
      name: "Cascate di Ouzoud",
      shortDescription:
        "Un giorno alle cascate di Ouzoud: 3 ore di strada panoramica, camminata guidata lungo salti di 110 m, bertucce in libertà e giro in barca facoltativo.",
      description:
        "Attraversa la campagna marocchina per 3 ore fino alle magnifiche cascate di Ouzoud, le più alte del Nord Africa con i loro 110 metri. Fai una camminata guidata lungo le cascate, osserva le bertucce nel loro habitat naturale, concediti un giro in barca facoltativo ai piedi dei salti d'acqua e pranza con una vista mozzafiato.",
      inclusions: "Trasporto",
      pickUpTime: "8:00",
      duration: "Giornata intera",
      highlights: [
        "Cascate alte 110 metri",
        "Bertucce in libertà",
        "Camminata guidata lungo le cascate",
        "Barca facoltativa e pranzo con vista",
      ],
    },
    "ourika-valley": {
      name: "Valle dell'Ourika",
      shortDescription:
        "Visita una casa berbera e un mercato locale, cammina fino alle sette cascate e rilassati lungo il fiume nella valle dell'Ourika, vicino a Marrakech.",
      description:
        "Scopri la splendida valle dell'Ourika, tra le montagne dell'Atlante. Visita case berbere tradizionali per conoscere la vita locale, esplora i vivaci mercati settimanali, cammina fino alle sette cascate e rilassati sulla riva del fiume, circondato dalle montagne.",
      inclusions: "Trasporto + guida",
      pickUpTime: "9:00",
      duration: "Giornata intera",
      highlights: [
        "Visita a case berbere tradizionali",
        "Mercato locale settimanale",
        "Camminata fino alle sette cascate",
        "Relax in riva al fiume",
      ],
    },
    essaouira: {
      name: "Essaouira",
      shortDescription:
        "Un giorno sulla costa atlantica: cooperativa dell'olio d'argan, tempo libero nella medina e sui bastioni di Essaouira, e pesce fresco in riva al mare.",
      description:
        "Raggiungi la costa atlantica per una giornata nella graziosa città fortificata di Essaouira. Lungo la strada, fermati nelle cooperative dell'olio d'argan per vedere come nasce il famoso olio marocchino; poi esplora liberamente la medina, patrimonio UNESCO, e i bastioni storici, e gusta pesce fresco in riva al mare.",
      inclusions: "Trasporto",
      pickUpTime: "8:00",
      duration: "Giornata intera",
      highlights: [
        "Sosta nelle cooperative dell'olio d'argan",
        "Tempo libero nella medina UNESCO e sui bastioni",
        "Pesce fresco in riva al mare",
        "Paesaggi della costa atlantica",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "Ouarzazate e Ait Ben Haddou",
      shortDescription:
        "Strada panoramica sul passo Tizi n'Tichka, visita guidata della kasbah di Ait Ben Haddou (UNESCO), poi kasbah Taourirt o studi cinematografici.",
      description:
        "Supera lo spettacolare passo Tizi n'Tichka per raggiungere l'iconica kasbah di Ait Ben Haddou, patrimonio mondiale dell'UNESCO e set di tanti film. Fai una visita guidata dell'antica fortezza in terra cruda, poi scopri la storica kasbah Taourirt o i famosi studi cinematografici di Ouarzazate, la Hollywood d'Africa.",
      inclusions: "Trasporto + guida",
      pickUpTime: "7:00",
      duration: "Giornata intera",
      highlights: [
        "Strada panoramica sul passo Tizi n'Tichka",
        "Visita guidata della kasbah di Ait Ben Haddou",
        "Visita della kasbah Taourirt",
        "Studi cinematografici di Ouarzazate",
      ],
    },
    imlil: {
      name: "Imlil (Monti dell'Atlante)",
      shortDescription:
        "Un giorno in un villaggio berbero ai piedi del monte Toubkal: camminata facile o giro a dorso di mulo e pranzo tradizionale da una famiglia locale.",
      description:
        "Raggiungi Imlil, un pittoresco villaggio berbero ai piedi del monte Toubkal, la vetta più alta del Nord Africa. Goditi una camminata facile o un giro a dorso di mulo tra noci e sentieri di montagna, e scopri la vera ospitalità berbera con un pranzo tradizionale a casa di una famiglia locale.",
      inclusions: "Trasporto + guida + pranzo",
      pickUpTime: "9:00",
      duration: "Giornata intera",
      highlights: [
        "Villaggio berbero ai piedi del monte Toubkal",
        "Camminata facile o giro a dorso di mulo",
        "Pranzo tradizionale con una famiglia locale",
        "Splendidi paesaggi dell'Atlante",
      ],
    },
    "cooking-class": {
      name: "Lezione di cucina",
      shortDescription:
        "Corso di cucina a Marrakech: compra ingredienti freschi al mercato e prepara tajine, couscous e tè alla menta a casa di una famiglia locale.",
      description:
        "Immergiti nella cucina marocchina con una lezione pratica. Si parte dal mercato locale, dove compri ingredienti freschi insieme a chi ti ospita, poi impari a preparare i piatti tradizionali (tajine, couscous e tè alla menta) a casa di una famiglia locale. Un'esperienza culturale tutta da gustare.",
      inclusions: "Spesa al mercato + lezione + pasto",
      pickUpTime: "10:00",
      duration: "Mezza giornata",
      highlights: [
        "Spesa di ingredienti freschi al mercato",
        "Preparazione di tajine e couscous",
        "L'arte del tè alla menta marocchino",
        "In cucina con una famiglia locale, a casa sua",
      ],
    },
    "chez-ali": {
      name: "Cena spettacolo Chez Ali",
      shortDescription:
        "Serata da Chez Ali, vicino a Marrakech: cena marocchina sotto grandi tende, gruppi folkloristici, musicisti gnawa e la fantasia a cavallo.",
      description:
        "Vivi una serata indimenticabile da Chez Ali, uno spettacolare locale per cene con spettacolo alle porte di Marrakech. Assapora la cucina marocchina tradizionale sotto grandi tende decorate, poi goditi uno show vivace con gruppi folkloristici, musicisti gnawa e l'emozionante fantasia a cavallo.",
      inclusions: "Trasporto + cena e spettacolo",
      pickUpTime: "20:00",
      duration: "Serata",
      highlights: [
        "Cena marocchina sotto tende tradizionali",
        "Gruppi folkloristici",
        "Musicisti gnawa",
        "Fantasia: spettacolo equestre",
      ],
    },
    "desert-chegaga": {
      name: "Deserto di Chegaga (3 giorni / 2 notti)",
      shortDescription:
        "3 giorni e 2 notti tra Tizi n'Tichka, Agdz, valle del Draa e M'hamid: notte in guesthouse, campo nel deserto e musica nomade.",
      description:
        "Parti per un'avventura di 3 giorni e 2 notti nel sud del Marocco. Supera il passo Tizi n'Tichka, visita Agdz e la verde valle del Draa, raggiungi le dune di M'hamid e rientra lungo la remota strada di Foum Zguid. Si dorme in una confortevole guesthouse e in un campo nel deserto, con giro in cammello e musica nomade attorno al fuoco.",
      inclusions: "Trasporto + guida + cammello + hotel/campo (cena + colazione)",
      pickUpTime: "7:00",
      duration: "3 giorni / 2 notti",
      highlights: [
        "Tizi n'Tichka, Agdz e valle del Draa",
        "Dune di M'hamid e strada di Foum Zguid",
        "Notti in guesthouse e in un campo nel deserto",
        "Giro in cammello e musica nomade",
      ],
    },
    "desert-merzouga": {
      name: "Deserto di Merzouga (3 giorni / 2 notti)",
      shortDescription:
        "Viaggio di 3 giorni attraverso le gole del Dades e del Todra fino alle dune di Erg Chebbi, con giro in cammello e notte in un campo nel deserto.",
      description:
        "Attraversa alcuni dei paesaggi più spettacolari del Marocco in questo viaggio di 3 giorni e 2 notti. Percorri le gole del Dades e del Todra, poi raggiungi le dune dorate di Erg Chebbi, vicino a Merzouga. Inoltrati nel Sahara in cammello e passa la notte in un campo sotto le stelle.",
      inclusions: "Trasporto + guida + cammello + hotel/campo (cena + colazione)",
      pickUpTime: "7:00",
      duration: "3 giorni / 2 notti",
      highlights: [
        "Gole del Dades e del Todra",
        "Dune dorate di Erg Chebbi",
        "In cammello nel Sahara",
        "Notte in un campo sotto le stelle",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "Da nord a sud: la scoperta definitiva del Marocco in 11 giorni",
      shortDescription:
        "Un viaggio privato di 11 giorni da Tangeri a Marrakech attraverso Chefchaouen, Fes, le dune di Merzouga nel Sahara, il Dades e Ait Ben Haddou.",
      description:
        "Dal fascino mediterraneo di Tangeri alle dune dorate del Sahara e alle strade vivaci di Marrakech, scopri il Marocco con un ritmo ben calibrato, trasporto privato, guide locali, un'escursione in cammello e due notti nella zona di Merzouga.",
      inclusions: "Trasporto privato + autista-guida + alloggio",
      pickUpTime: "Tangeri",
      duration: "11 giorni / 10 notti",
      highlights: [
        "Chefchaouen e le cascate di Akchour",
        "La medina di Fes e i souk di Marrakech",
        "Due notti a Merzouga con escursione in cammello",
        "Ait Ben Haddou e l'Alto Atlante",
      ],
    },
    "fes-desert-marrakech-10-nights": {
      name: "Scopri il Marocco in 10 notti – Fes, deserto e Marrakech",
      shortDescription: "Un viaggio privato da Fes attraverso Chefchaouen, il Sahara, le gole del Dades e Ait Ben Haddou fino a Marrakech.",
      description: "Scopri il Marocco dalle strade blu di Chefchaouen e dall'antica medina di Fes fino al Sahara, alle gole del Dades, ad Ait Ben Haddou e a Marrakech.",
      inclusions: "Trasporto + guida + alloggio in hotel, riad e campo nel deserto",
      pickUpTime: "Fes",
      duration: "11 giorni / 10 notti",
      highlights: ["Città imperiali: la medina di Fes e i souk di Marrakech", "La Perla Blu: Chefchaouen e le cascate di Akchour", "Esperienza nel Sahara: trekking in cammello e due notti nel deserto", "Siti UNESCO: Ait Ben Haddou e antiche medine", "Paesaggi spettacolari: Alto Atlante e gole del Todra e del Dades", "Giardini, hammam tradizionali e artigianato marocchino"],
    },
    "casablanca-morocco-journey": {
      name: "Viaggio in Marocco di 10 giorni – Partenza e arrivo a Casablanca 🌞",
      shortDescription: "Un viaggio privato con partenza e arrivo a Casablanca, attraverso Chefchaouen, Fes, il Sahara, le gole del Todra, Ait Ben Haddou e Marrakech.",
      description: "Da Casablanca alle città blu delle montagne, alle medine imperiali, alle dune del Sahara, alle gole spettacolari e a Marrakech, prima di tornare a Casablanca.",
      inclusions: "Trasporto + guida + alloggio in hotel, riad e campo nel deserto",
      pickUpTime: "Casablanca",
      duration: "10 giorni / 9 notti",
      highlights: ["Casablanca e la moschea Hassan II", "Chefchaouen e le cascate di Akchour", "Medina di Fes, souk e botteghe artigiane", "Trekking in cammello e campo di lusso nel Sahara", "Gole del Todra e attraversamento dell'Alto Atlante", "Ait Ben Haddou e i giardini di Marrakech"],
    },
  },
};

export function getLocalizedCategory(category: TourCategory, language: LanguageCode = "en") {
  return categoryLabels[language]?.[category] ?? category;
}

export function getLocalizedTours(language: LanguageCode = "en"): Tour[] {
  const translations = localizedTourText[language] ?? {};

  return baseTours.map((tour) => {
    const translation = translations[tour.id] ?? {};

    return {
      ...tour,
      name: translation.name ?? tour.name,
      category: translation.category ?? tour.category,
      shortDescription: translation.shortDescription ?? tour.shortDescription,
      description: translation.description ?? tour.description,
      inclusions: translation.inclusions ?? tour.inclusions,
      groupPrice: translation.groupPrice ?? tour.groupPrice,
      privatePrice: translation.privatePrice ?? tour.privatePrice,
      currency: translation.currency ?? tour.currency,
      groupPriceLabel: translation.groupPriceLabel ?? tour.groupPriceLabel,
      privatePriceLabel: translation.privatePriceLabel ?? tour.privatePriceLabel,
      pickUpTime: translation.pickUpTime ?? tour.pickUpTime,
      duration: translation.duration ?? tour.duration,
      highlights: translation.highlights ?? tour.highlights,
      options: translation.options
        ? translation.options.map((option) => ({
            title: option.title ?? "",
            inclusions: option.inclusions ?? "",
            groupPrice: option.groupPrice ?? "",
            privatePrice: option.privatePrice ?? "",
            pickUpTime: option.pickUpTime ?? "",
          }))
        : tour.options,
    };
  });
}

export const tours: Tour[] = baseTours;
