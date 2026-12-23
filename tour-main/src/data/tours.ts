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
      "A private journey from Tangier through Chefchaouen, Fes, the Sahara, Ait Ben Haddou, and Marrakech.",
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
      "Choose a desert package with quad, camel, pool access, or dinner experiences.",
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
      "Choose a Palm Grove adventure with quad, camel, buggy, or horseback options.",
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
      "Visit Berber houses, explore weekly local markets, hike seven cascading waterfalls, and relax by the river.",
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
    name: "Private Local Expert Guide in Marrakech",
    category: "City & Culture",
    shortDescription:
      "Explore Marrakech with a born-and-raised local guide who speaks several languages and knows the city inside out. Enjoy a tailor-made experience, from the medina and souks to hidden gems off the beaten path.",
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
    "Multi-Day Desert Trips": "Voyages désertiques sur plusieurs jours",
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
    "Multi-Day Desert Trips": "Viajes de desierto de varios días",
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
      name: "Private Local Expert Guide in Marrakech",
      shortDescription:
        "Explore Marrakech with a born-and-raised local guide who speaks several languages and knows the city inside out. Enjoy a tailor-made experience, from the medina and souks to hidden gems off the beaten path.",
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
      name: "Guide local privé expert à Marrakech",
      shortDescription:
        "Explorez Marrakech avec un guide local né et élevé dans la ville, qui parle plusieurs langues et la connaît parfaitement. Profitez d'une expérience sur mesure, de la médina et des souks aux lieux cachés hors des sentiers battus.",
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
      shortDescription: "Choisissez un forfait désert avec quad, chameau, accès piscine ou expériences dîner.",
      description:
        "À seulement une courte distance de Marrakech, le désert rocheux d'Agafay offre une escapade magnifique avec de nombreuses activités. Promenez-vous à dos de chameau dans le paysage désertique, ressentez l'adrénaline du quad sur des terrains accidentés, et profitez de la piscine ou d'un dîner traditionnel et d'un spectacle vivant sous les étoiles.",
      inclusions: "Transport + activité",
      pickUpTime: "9h / 14h / 15h",
      duration: "Demi / journée complète",
      highlights: [
        "Choisissez votre forfait Agafay préféré",
        "Accès piscine et options repas dans le désert",
        "Expériences quad, chameau et spectacle du soir",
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
      shortDescription: "Choisissez une aventure dans le Palm Grove avec options quad, chameau, buggy ou cheval.",
      description:
        "Explorez la luxuriante Palmeraie — la vaste palmeraie de Marrakech — lors d'une aventure de demi-journée. Choisissez le quad, le buggy, le trek à chameau à travers l'oasis ou le cheval le long de sentiers ombragés. Un mélange parfait d'adrénaline et de beauté naturelle juste à la sortie de la ville.",
      inclusions: "Transport + activité",
      pickUpTime: "9:00 / 14:00",
      duration: "Demi-journée",
      highlights: [
        "Aventures quad et chameau dans la palmeraie",
        "Expériences buggy et cheval disponibles",
        "Départs flexibles pour excursions demi-journée",
        "Mélange idéal entre adrénaline et nature pittoresque",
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
      shortDescription: "Vols au lever du soleil sur les plaines de la Palmeraie et villages berbères avec vue sur l'Atlas, plus un petit-déjeuner berbère.",
      description:
        "Vivez la magie d'un vol en montgolfière au lever du soleil au-dessus des plaines de la Palmeraie et des villages berbères traditionnels. Profitez de vues panoramiques à couper le souffle sur l'Atlas tandis que la lumière dorée baigne le paysage. Après l'atterrissage, dégustez un petit-déjeuner berbère traditionnel au cœur de la campagne.",
      inclusions: "Transport + montgolfière + petit-déjeuner",
      pickUpTime: "5:00 AM",
      duration: "Demi-journée",
      highlights: [
        "Vol au lever du soleil",
        "Vue aérienne de la Palmeraie et des villages berbères",
        "Panorama de l'Atlas",
        "Petit-déjeuner berbère traditionnel",
      ],
    },
    "ouzoud-waterfalls": {
      name: "Cascade d'Ouzoud",
      shortDescription: "Sortie journée avec un trajet panoramique de 3h, randonnée guidée le long de cascades de 110 m, observation de singes, bateau optionnel et déjeuner avec vue.",
      description:
        "Parcourez la campagne marocaine lors d'un trajet panoramique de 3 heures jusqu'aux magnifiques cascades d'Ouzoud, les plus hautes chutes d'Afrique du Nord à 110 mètres. Faites une randonnée guidée le long des cascades, admirez les macaques de Barbarie dans leur habitat naturel, profitez d'un bateau optionnel au pied des cascades et savourez un déjeuner avec une vue imprenable.",
      inclusions: "Transport + guide + bateau",
      pickUpTime: "8:00",
      duration: "Journée complète",
      highlights: [
        "Cascades de 110 mètres",
        "Observation des macaques de Barbarie",
        "Randonnée guidée le long des chutes",
        "Bateau optionnel et déjeuner avec vue",
      ],
    },
    "ourika-valley": {
      name: "Vallée d'Ourika",
      shortDescription: "Visitez des maisons berbères, explorez les marchés locaux hebdomadaires, randonnée jusqu'à sept cascades et détente au bord de la rivière.",
      description:
        "Échappez-vous à la magnifique vallée d'Ourika dans l'Atlas. Visitez les maisons berbères traditionnelles pour découvrir la vie locale, explorez les marchés hebdomadaires animés, randonnée jusqu'à sept cascades, puis détendez-vous au bord de la rivière au milieu d'un paysage montagneux spectaculaire.",
      inclusions: "Transport & guide",
      pickUpTime: "9:00",
      duration: "Journée complète",
      highlights: [
        "Visites de maisons berbères traditionnelles",
        "Exploration des marchés locaux",
        "Randonnée jusqu'à sept cascades",
        "Détente au bord de la rivière de montagne",
      ],
    },
    essaouira: {
      name: "Essaouira",
      shortDescription: "Excursion côtière avec arrêts à l'association d'huile d'argan, temps libre à la médina et aux remparts, et dîner de fruits de mer au bord de la mer.",
      description:
        "Rendez-vous sur la côte atlantique pour une journée dans la charmante ville fortifiée d'Essaouira. Faites étape dans les coopératives d'huile d'argan pour voir la fabrication de cette huile réputée, profitez d'un temps libre pour explorer la médina classée UNESCO et les remparts historiques, puis dînez au bord de la mer.",
      inclusions: "Transport",
      pickUpTime: "8:00",
      duration: "Journée complète",
      highlights: [
        "Visites de coopératives d'huile d'argan",
        "Temps libre à la médina & remparts UNESCO",
        "Dîner de fruits de mer en bord de mer",
        "Paysage côtier atlantique",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "Ouarzazate & Aït Ben Haddou",
      shortDescription: "Route panoramique sur le col de Tizi n'Tichka, visite guidée de la Kasbah classée UNESCO Aït Ben Haddou, et Kasbah Taourirt ou Studios de cinéma.",
      description:
        "Traversez le spectaculaire col de Tizi n'Tichka pour atteindre la célèbre Kasbah Aït Ben Haddou, site du patrimoine mondial de l'UNESCO. Profitez d'une visite guidée de la forteresse ancienne en boue, puis visitez la Kasbah Taourirt ou les célèbres studios de cinéma d'Ouarzazate, Hollywood d'Afrique.",
      inclusions: "Transport + guide",
      pickUpTime: "7:00",
      duration: "Journée complète",
      highlights: [
        "Route panoramique du col de Tizi n'Tichka",
        "Visite guidée de la Kasbah Aït Ben Haddou",
        "Visite de la Kasbah Taourirt",
        "Studios de cinéma d'Ouarzazate",
      ],
    },
    imlil: {
      name: "Imlil (Atlas)",
      shortDescription: "Évasion dans un village berbère au pied du Mont Toubkal avec randonnée légère ou balade à mule et déjeuner familial traditionnel.",
      description:
        "Retraite à Imlil, un village berbère pittoresque au pied du mont Toubkal, plus haut sommet d'Afrique du Nord. Profitez d'une randonnée légère ou d'une balade à mule à travers les vergers de noyers et les sentiers de montagne, et découvrez l'hospitalité berbère avec un déjeuner traditionnel partagé en famille.",
      inclusions: "Transport + guide + déjeuner",
      pickUpTime: "9:00",
      duration: "Journée complète",
      highlights: [
        "Village berbère au pied du mont Toubkal",
        "Randonnée légère ou balade à mule",
        "Déjeuner traditionnel avec une famille locale",
        "Scène magnifique de l'Atlas",
      ],
    },
    "cooking-class": {
      name: "Cours de cuisine",
      shortDescription: "Achetez des ingrédients frais au marché et préparez des plats traditionnels — tagine, couscous et thé à la menthe — avec une famille locale.",
      description:
        "Plongez dans la cuisine marocaine avec un atelier de cuisine pratique. Commencez au marché local pour acheter des ingrédients frais, puis apprenez à préparer des plats traditionnels — tagine, couscous et thé à la menthe — dans la maison d'une famille locale.",
      inclusions: "Achats + leçon + repas",
      pickUpTime: "10:00",
      duration: "Demi-journée",
      highlights: [
        "Achats de légumes au marché",
        "Préparation pratique de tagine & couscous",
        "Apprentissage du thé à la menthe marocain",
        "Cuisine avec une famille locale chez elle",
      ],
    },
    "chez-ali": {
      name: "Dîner spectacle Chez Ali",
      shortDescription: "Soirée de cuisine marocaine sous des tentes traditionnelles avec folklore, musiciens Gnawa et spectacles équestres.",
      description:
        "Passez une soirée inoubliable chez Ali, un lieu de spectacle gastronomique spectaculaire hors de Marrakech. Dînez dans la cuisine marocaine traditionnelle servie sous de grandes tentes décorées, puis rejoignez un spectacle vibrant avec folklore, musiciens Gnawa et la spectaculaire Fantasia équestre.",
      inclusions: "Transport + dîner & spectacle",
      pickUpTime: "20:00",
      duration: "Soirée",
      highlights: [
        "Dîner marocain sous tentes traditionnelles",
        "Performances folkloriques",
        "Musiciens Gnawa",
        "Spectacle équestre Fantasia",
      ],
    },
    "desert-chegaga": {
      name: "Désert Chegaga (3 jours / 2 nuits)",
      shortDescription: "Traverse Tizi n'Tichka, Agdz, la vallée de Draa, M'hamid et Foum Zguid avec nuit en guesthouse et camp désertique avec musique nomade.",
      description:
        "Participez à une aventure de 3 jours et 2 nuits à travers le sud du Maroc. Traversez le col de Tizi n'Tichka, visitez Agdz et la verdoyante vallée de Draa, puis atteignez les dunes de M'hamid et revenez par la route isolée de Foum Zguid. Nuit dans une guesthouse et un camp désertique avec trek à chameau et musique nomade.",
      inclusions: "Transport + guide + chameau + hôtel/camp (dîner + petit-déjeuner)",
      pickUpTime: "7:00",
      duration: "3 jours / 2 nuits",
      highlights: [
        "Tizi n'Tichka, Agdz & Vallée de Draa",
        "Dunes de M'hamid & route de Foum Zguid",
        "Guesthouse & camp désertique",
        "Trek à chameau & musique nomade",
      ],
    },
    "desert-merzouga": {
      name: "Désert Merzouga (3 jours / 2 nuits)",
      shortDescription: "Traverse les gorges de Dades et Todra, les dunes d'Erg Chebbi avec trek à chameau et nuit en camp désertique.",
      description:
        "Parcourez certains des paysages les plus spectaculaires du Maroc lors de ce voyage de 3 jours et 2 nuits. Traversez la spectaculaire gorge de Dades et la majestueuse gorge de Todra, puis atteignez les dunes dorées d'Erg Chebbi près de Merzouga. Profitez d'un trek à chameau dans le Sahara et passez la nuit dans un camp désertique sous les étoiles.",
      inclusions: "Transport + guide + chameau + hôtel/camp (dîner + petit-déjeuner)",
      pickUpTime: "7:00",
      duration: "3 jours / 2 nuits",
      highlights: [
        "Gorge de Dades & Todra",
        "Dunes dorées d'Erg Chebbi",
        "Trek à chameau dans le Sahara",
        "Nuit en camp désertique sous les étoiles",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "Du Nord au Sud : l'ultime découverte du Maroc en 11 jours",
      shortDescription:
        "Un voyage privé de Tanger à Marrakech, en passant par Chefchaouen, Fès, le Sahara et Aït Ben Haddou.",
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
      name: "مرشد محلي خاص وخبير في مراكش",
      shortDescription:
        "استكشف مراكش مع مرشد محلي وُلد ونشأ فيها، ويتحدث عدة لغات ويعرف المدينة جيدًا. استمتع بتجربة مصممة لك، من المدينة القديمة والأسواق إلى الأماكن الخفية بعيدًا عن المسارات المعتادة.",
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
      shortDescription: "اختر باقة صحراوية مع كواد، جمل، وصول إلى المسبح أو تجارب العشاء.",
      description:
        "على بعد رحلة قصيرة من مراكش، تقدم صحراء أغافي الصخرية فرصة مذهلة بمجموعة متنوعة من الأنشطة. اركب الجمال عبر المناظر الصحراوية الحجرية، واستمتع بالإثارة في ركوب الكواد عبر التضاريس الوعرة، واستمتع بقضاء الوقت في المسبح أو عشاء تقليدي وعرض حي تحت النجوم.",
      inclusions: "النقل + النشاط",
      pickUpTime: "9 صباحًا / 2 بعد الزوال / 3 بعد الزوال",
      duration: "نصف / يوم كامل",
      highlights: [
        "اختر باقة أنشطة أغافي المفضلة",
        "وصول إلى المسبح وخيارات تناول الطعام الصحراوي",
        "تجارب الكواد والجمل والعروض الليلية",
        "أوقات استلام مرنة طوال اليوم",
      ],
      options: [
        { title: "النقل + كواد + جمل + مسبح + عشاء وعرض", inclusions: "ركوب كواد، ركوب جمل، الدخول إلى المسبح، عشاء وعرض", groupPrice: "50 €", privatePrice: "180 €", pickUpTime: "3 مساءً" },
        { title: "النقل + كواد + مسبح + عشاء وعرض", inclusions: "ركوب كواد، الوصول للمسبح، عشاء وعرض", groupPrice: "45 €", privatePrice: "160 €", pickUpTime: "3 مساءً" },
        { title: "النقل + جمل + مسبح + عشاء وعرض", inclusions: "ركوب جمل، الوصول للمسبح، عشاء وعرض", groupPrice: "40 €", privatePrice: "130 €", pickUpTime: "3 مساءً" },
        { title: "النقل + مسبح + غداء", inclusions: "وصول المسبح والغداء", groupPrice: "55 €", privatePrice: "130 €", pickUpTime: "9 صباحًا" },
        { title: "النقل + مسبح + عشاء وعرض", inclusions: "وصول المسبح، عشاء وعرض", groupPrice: "35 €", privatePrice: "130 €", pickUpTime: "3 مساءً" },
        { title: "النقل + كواد لمدة ساعتين", inclusions: "مغامرة كواد لمدة ساعتين", groupPrice: "45 €", privatePrice: "140 €", pickUpTime: "9 صباحًا / 2 مساءً" },
        { title: "النقل + جمل لمدة ساعة", inclusions: "رحلة جمل لمدة ساعة", groupPrice: "30 €", privatePrice: "90 €", pickUpTime: "9 صباحًا / 2 مساءً" },
      ],
    },
    palmeraie: {
      name: "واحة النخيل (Palmeraie)",
      shortDescription: "اختر مغامرة في النخيل مع خيارات الكواد والجمل والبوغي والخيول.",
      description:
        "استكشف بالمرائي الخصبة — غابة النخيل الواسعة في مراكش — في مغامرة نصف يومية. اختر بين ركوب الكواد، أو سيارات البوغي الصحراوية، أو رحلات الجمل عبر الواحة، أو ركوب الخيل على المسارات المظللة. مزيج مثالي من الإثارة والجمال الطبيعي خارج المدينة مباشرة.",
      inclusions: "النقل + النشاط",
      pickUpTime: "9:00 / 14:00",
      duration: "نصف يوم",
      highlights: [
        "مغامرات الكواد والجمل في النخيل",
        "تجارب البوغي والخيول متاحة",
        "مغادرة مرنة للرحلات نصف اليومية",
        "مزيج مثالي من الإثارة والمناظر الطبيعية",
      ],
      options: [
        { title: "النقل + كواد 2س + جمل 1س", inclusions: "كواد 2 ساعة + جمل 1 ساعة", groupPrice: "40 €", privatePrice: "90 €", pickUpTime: "9 صباحًا / 2 مساءً" },
        { title: "النقل + كواد 2س", inclusions: "رحلة كواد 2 ساعة", groupPrice: "35 €", privatePrice: "80 €", pickUpTime: "9 صباحًا / 2 مساءً" },
        { title: "النقل + جمل 1س", inclusions: "رحلة جمل 1 ساعة", groupPrice: "30 €", privatePrice: "50 €", pickUpTime: "9 صباحًا / 2 مساءً" },
        { title: "النقل + كواد 2س + حصان 1س", inclusions: "كواد 2 ساعة + ركوب حصان 1 ساعة", groupPrice: "60 €", privatePrice: "130 €", pickUpTime: "9 صباحًا / 2 مساءً" },
        { title: "النقل + حصان 1س", inclusions: "ركوب حصان 1 ساعة", groupPrice: "40 €", privatePrice: "85 €", pickUpTime: "9 صباحًا / 2 مساءً" },
        { title: "النقل + بوغي 2س", inclusions: "مغامرة بوغي 2 ساعة", groupPrice: "50 €", privatePrice: "110 €", pickUpTime: "9 صباحًا / 2 مساءً" },
      ],
    },
    "hot-air-balloon": {
      name: "البالون الهوائي",
      shortDescription: "رحلات شروق الشمس فوق سهول بالمرائي وقرى البربر مع إطلالات على جبال الأطلس، بالإضافة إلى إفطار بربري.",
      description:
        "استمتع بسحر رحلة بالون الهواء الساخن عند شروق الشمس فوق سهول بالمرائي والقرى البربرية التقليدية. استمتع بإطلالات بانورامية خلابة على جبال الأطلس مع شروق الشمس الذهبي. وبعد الهبوط، استمتع بإفطار بربري تقليدي في قلب الريف.",
      inclusions: "النقل + البالون + الإفطار",
      pickUpTime: "5:00 صباحًا",
      duration: "نصف يوم",
      highlights: [
        "رحلة بالون شروق الشمس",
        "إطلالة جوية على بالمرائي والقرى البربرية",
        "بانوراما جبال الأطلس",
        "إفطار بربري تقليدي",
      ],
    },
    "ouzoud-waterfalls": {
      name: "شلالات أوزود",
      shortDescription: "رحلة يومية مع رحلة بانورامية 3 ساعات، ومشي موجه على شلالات ارتفاع 110 متر، ومشاهدة القرود البرية، وقارب اختياري، وغداء مع إطلالة.",
      description:
        "سافر عبر الريف المغربي في رحلة بانورامية تستغرق 3 ساعات إلى شلالات أوزود الرائعة، وهي أعلى الشلالات في شمال إفريقيا بارتفاع 110 مترًا. استمتع بمشي موجه على طول الشلالات، وراقب قرود ماكاق البربري في بيئتها الطبيعية، واستمتع بقارب اختياري عند قاعدة الشلالات، وتذوق الغداء مع إطلالة رائعة على الشلالات.",
      inclusions: "النقل + المرشد + القارب",
      pickUpTime: "8:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "شلالات ارتفاع 110 متر",
        "مراقبة قرود ماكاق البربري",
        "مشي موجه على طول الشلالات",
        "قارب اختياري وغداء مع إطلالة",
      ],
    },
    "ourika-valley": {
      name: "وادي أوريكا",
      shortDescription: "زر منازل البربر، واستكشف الأسواق المحلية الأسبوعية، وامشِ إلى سبع شلالات متتالية، واسترخِ على ضفاف النهر.",
      description:
        "اهرب إلى وادي أوريكا الجميل في جبال الأطلس. زر منازل البربر التقليدية لتتعرف على الحياة المحلية، واستكشف الأسواق الأسبوعية المفعمة بالحياة، وامشِ إلى سبع شلالات متتالية، ثم استرخِ على ضفاف النهر في بيئة جبلية ساحرة.",
      inclusions: "النقل + المرشد",
      pickUpTime: "9:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "زيارات إلى منازل البربر التقليدية",
        "استكشاف السوق المحلي الأسبوعي",
        "مشي إلى سبع شلالات متتالية",
        "الاسترخاء على ضفاف نهر الجبل",
      ],
    },
    essaouira: {
      name: "الصويرة",
      shortDescription: "رحلة يومية ساحلية مع توقفات في تعاونيات زيت الأركان، ووقت حر في المدينة القديمة والسور، وعشاء بحر.",
      description:
        "انتقل إلى الساحل الأطلسي لقضاء يوم في مدينة الصويرة الساحرة المحصنة. توقف في تعاونيات زيت الأركان لرؤية كيف يُصنع زيت المغرب الشهير، واستمتع بوقت حر لاستكشاف المدينة القديمة المدرجة في اليونسكو والسور التاريخي، ثم تناول مأكولات بحرية طازجة على الشاطئ.",
      inclusions: "النقل",
      pickUpTime: "8:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "زيارات تعاونيات زيت الأركان",
        "وقت حر في المدينة القديمة والسور",
        "عشاء بحر في الساحل",
        "مناظر ساحلية الأطلسية",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "ورزازات وأيت بن حدّو",
      shortDescription: "رحلة بانورامية عبر ممر تيزي نيتشكا، زيارة مرشدة لقصة قلعة أيت بن حدّو، وقلعة تاوريرت أو استوديوهات الفيلم.",
      description:
        "مر عبر ممر تيزي نيتشكا المهيب للوصول إلى قلعة أيت بن حدّو الشهيرة، وهي موقع تراث عالمي لليونسكو، وقد ظهرت في أعمال سينمائية كثيرة. استمتع بزيارة موجهة للحصن القديم المبني بالطين، ثم زر قلعة تاوريرت أو استوديوهات السينما المشهورة في ورزازات، هوليوود أفريقيا.",
      inclusions: "النقل + المرشد",
      pickUpTime: "7:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "رحلة بانورامية عبر ممر تيزي نيتشكا",
        "زيارة مرشدة لقلعة أيت بن حدّو",
        "زيارة قلعة تاوريرت",
        "استوديوهات سينما ورزازات",
      ],
    },
    imlil: {
      name: "إمليل (جبال الأطلس)",
      shortDescription: "تجربة في قرية بربرية عند سفح جبل توبقال مع تمشية خفيفة أو ركوب الحمير وغداء عائلي تقليدي.",
      description:
        "قم بالاسترخاء في إمليل، قرية بربرية خلابة تقع عند سفح جبل توبقال، أعلى قمة في شمال إفريقيا. استمتع بالتنزه الخفيف أو ركوب الحمير عبر بساتين الجوز والممرات الجبلية، واستمتع بالضيافة البربرية الحقيقية مع غداء تقليدي يشاركه مع عائلة محلية في منزلها.",
      inclusions: "النقل + المرشد + الغداء",
      pickUpTime: "9:00 صباحًا",
      duration: "يوم كامل",
      highlights: [
        "قرية بربرية عند سفح جبل توبقال",
        "تمشية خفيفة أو ركوب الحمير",
        "غداء تقليدي مع عائلة محلية",
        "مناظر جميلة لجبال الأطلس",
      ],
    },
    "cooking-class": {
      name: "دروس الطبخ",
      shortDescription: "اشترِ مكونات طازجة في السوق ثم حضّر أطباقًا تقليدية — الطاجين والكوسكوس والشاي بالنعناع — مع عائلة محلية.",
      description:
        "انغمس في المطبخ المغربي من خلال درس طبخ عملي. ابدأ في السوق المحلي لشراء مكونات طازجة، ثم تعلم إعداد الأطباق التقليدية — الطاجين والكوسكوس والشاي بالنعناع — في منزل عائلة محلية.",
      inclusions: "الشراء + الدرس + الطعام",
      pickUpTime: "10:00 صباحًا",
      duration: "نصف يوم",
      highlights: [
        "تسوق من السوق للمكونات الطازجة",
        "تحضير الطاجين والكوسكوس بشكل عملي",
        "تعلم فن شاي النعناع المغربي",
        "الطبخ مع عائلة محلية في منزلها",
      ],
    },
    "chez-ali": {
      name: "عشاء وعرض Chez Ali",
      shortDescription: "مساء من المطبخ المغربي تحت الخيام التقليدية مع عروض فلكلورية وموسيقيي Gnawa وعروض الفروسية.",
      description:
        "قضِ ليلة لا تُنسى في Chez Ali، وهو مكان عرض عشاء رائع خارج مراكش. تناول المأكولات المغربية التقليدية المقدم تحت الخيام المزخرفة الكبيرة، ثم استمتع بعرض متنوع يشمل العروض الفلكلورية وموسيقيي Gnawa والمشهد الفروسية المثير Fantasia.",
      inclusions: "النقل + العشاء + العرض",
      pickUpTime: "8:00 مساءً",
      duration: "مساء",
      highlights: [
        "عشاء مغربي تحت الخيام التقليدية",
        "عروض فلكلورية",
        "موسيقيون Gnawa",
        "عرض الفروسية Fantasia",
      ],
    },
    "desert-chegaga": {
      name: "صحراء شكاكة (3 أيام / 2 ليال)",
      shortDescription: "تمر عبر تيزي نيتشكا وأغدز ووادي الدرى ومحميد وفوم زغيد مع إقامة في ضيافة ومخيم صحراوي مع موسيقى بدوية.",
      description:
        "انطلق في مغامرة صحراوية لمدة 3 أيام و2 ليلة عبر جنوب المغرب. عبر ممر تيزي نيتشكا، وزر أغدز ووادي الدرى الخضر، ثم وصل إلى كهوف محميد والعودة عبر طريق فوم زغيد النائي. قم بالإقامة في ضيافة ومخيم صحراوي مع ركوب الجمال وموسيقى بدوية حول نار المخيم.",
      inclusions: "النقل + المرشد + الجمل + الفندق/المخيم (العشاء + الإفطار)",
      pickUpTime: "7:00 صباحًا",
      duration: "3 أيام / 2 ليال",
      highlights: [
        "تيزي نيتشكا، أغدز ووادي الدرى",
        "كثبان محميد وطريق فوم زغيد",
        "إقامة في ضيافة ومخيم صحراوي",
        "ركوب الجمال والموسيقى البدوية",
      ],
    },
    "desert-merzouga": {
      name: "صحراء مرزوكة (3 أيام / 2 ليال)",
      shortDescription: "تمر عبر وادي دادس وتودرا وكثبان إرغ شبي مع ركوب الجمل وإقامة في مخيم صحراوي ليلًا.",
      description:
        "تجول عبر بعض أكثر المناظر روعة في المغرب في هذه الرحلة لمدة 3 أيام و2 ليلة. سافر عبر وادي دادس المهيب ووادي تودرا الشاهق، ثم وصل إلى كثبان إرغ شبي الذهبية قرب مرزوك. استمتع برحلة الجمل إلى الصحراء وقم بقضاء الليل في مخيم صحراوي تحت النجوم.",
      inclusions: "النقل + المرشد + الجمل + الفندق/المخيم (العشاء + الإفطار)",
      pickUpTime: "7:00 صباحًا",
      duration: "3 أيام / 2 ليال",
      highlights: [
        "وادي دادس ووادي تودرا",
        "كثبان إرغ شبي الذهبية",
        "رحلة الجمل إلى الصحراء",
        "مخيم صحراوي ليلًا تحت النجوم",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "من الشمال إلى الجنوب: اكتشاف المغرب في 11 يومًا",
      shortDescription:
        "رحلة خاصة من طنجة عبر شفشاون وفاس والصحراء وآيت بن حدّو وصولًا إلى مراكش.",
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
      duration: "١١ يومًا / ١٠ ليالٍ",
      highlights: ["المدن الإمبراطورية: مدينة فاس العتيقة وأسواق مراكش", "اللؤلؤة الزرقاء: شفشاون وشلالات أقشور", "تجربة الصحراء: ركوب الجمال وليلتان في الصحراء", "مواقع اليونسكو: آيت بن حدّو والمدن العتيقة", "مناظر مهيبة: جبال الأطلس ومضايق تودرا ودادس", "الحدائق والحمّامات التقليدية والحرف المغربية"],
    },
    "casablanca-morocco-journey": {
      name: "رحلة مغربية لمدة ١٠ أيام – البداية والنهاية في الدار البيضاء 🌞",
      shortDescription: "رحلة خاصة تبدأ وتنتهي في الدار البيضاء، مرورًا بشفشاون وفاس والصحراء ومضايق تودرا وآيت بن حدّو ومراكش.",
      description: "من الدار البيضاء إلى المدن الجبلية الزرقاء والمدن العتيقة الإمبراطورية وكثبان الصحراء والمضايق الساحرة ومراكش، ثم العودة إلى الدار البيضاء.",
      inclusions: "النقل + المرشد + الإقامة في الفنادق والرياض والمخيم",
      pickUpTime: "الدار البيضاء",
      duration: "١٠ أيام / ٩ ليالٍ",
      highlights: ["معالم الدار البيضاء ومسجد الحسن الثاني", "شفشاون وشلالات أقشور", "مدينة فاس العتيقة والأسواق وورش الحرف", "ركوب الجمال ومخيم فاخر في الصحراء", "مضايق تودرا وعبور الأطلس الكبير", "آيت بن حدّو وحدائق مراكش"],
    },
  },
  es: {
    "private-local-guide-marrakech": {
      name: "Guía local privado experto en Marrakech",
      shortDescription:
        "Explora Marrakech con un guía local nacido y criado en la ciudad, que habla varios idiomas y la conoce a fondo. Disfruta de una experiencia a medida, desde la medina y los zocos hasta rincones ocultos fuera de las rutas habituales.",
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
      shortDescription: "Elige un paquete del desierto con quad, camello, acceso a la piscina o experiencias de cena.",
      description:
        "A solo unos minutos de Marrakech, el rocoso desierto de Agafay ofrece una escapada fascinante con una variedad de actividades. Pasea en camello por el paisaje desértico, siente la emoción del quad sobre terrenos accidentados y disfruta del tiempo en la piscina o de una cena tradicional con espectáculo bajo las estrellas.",
      inclusions: "Transporte + actividad",
      pickUpTime: "9:00 / 14:00 / 15:00",
      duration: "Media / jornada completa",
      highlights: [
        "Elige tu paquete de actividades de Agafay",
        "Acceso a la piscina y opciones de cena en el desierto",
        "Experiencias de quad, camello y espectáculo nocturno",
        "Horarios flexibles de recogida durante todo el día",
      ],
      options: [
        { title: "Transporte + Quad + Camello + piscina + cena y espectáculo", inclusions: "Paseo en quad, paseo en camello, acceso a la piscina, cena y espectáculo", groupPrice: "50 €", privatePrice: "180 €", pickUpTime: "3 PM" },
        { title: "Transporte + Quad + piscina + cena y espectáculo", inclusions: "Quad, acceso a la piscina, cena y espectáculo", groupPrice: "45 €", privatePrice: "160 €", pickUpTime: "3 PM" },
        { title: "Transporte + Camello + piscina + cena y espectáculo", inclusions: "Paseo en camello, acceso a la piscina, cena y espectáculo", groupPrice: "40 €", privatePrice: "130 €", pickUpTime: "3 PM" },
        { title: "Transporte + piscina y almuerzo", inclusions: "Acceso a la piscina y almuerzo", groupPrice: "55 €", privatePrice: "130 €", pickUpTime: "9 AM" },
        { title: "Transporte + piscina + cena y espectáculo", inclusions: "Acceso a la piscina, cena y espectáculo", groupPrice: "35 €", privatePrice: "130 €", pickUpTime: "3 PM" },
        { title: "Transporte + quad 2h", inclusions: "Aventura en quad de 2 horas", groupPrice: "45 €", privatePrice: "140 €", pickUpTime: "9 AM / 2 PM" },
        { title: "Transporte + camello 1h", inclusions: "Paseo en camello de 1 hora", groupPrice: "30 €", privatePrice: "90 €", pickUpTime: "9 AM / 2 PM" },
      ],
    },
    palmeraie: {
      name: "Palmeraie",
      shortDescription: "Elige una aventura en el oasis con opciones de quad, camello, buggy o caballo.",
      description:
        "Explora la exuberante Palmeraie: la gran palmera de Marrakech en una aventura de media jornada. Elige entre paseos en quad, buggy por dunas, paseos en camello a través del oasis o paseos a caballo por senderos sombreados. Una mezcla perfecta de adrenalina y belleza natural justo fuera de la ciudad.",
      inclusions: "Transporte + actividad",
      pickUpTime: "9:00 / 14:00",
      duration: "Media jornada",
      highlights: [
        "Aventuras en quad y camello en la palmeraie",
        "Experiencias de buggy y caballo disponibles",
        "Salidas flexibles para excursiones de media jornada",
        "Combinación ideal de emoción y naturaleza escénica",
      ],
      options: [
        { title: "Transporte + Quad 2H + Camello 1H", inclusions: "Quad 2h + camello 1h", groupPrice: "40 €", privatePrice: "90 €", pickUpTime: "9 AM / 2 PM" },
        { title: "Transporte + Quad 2H", inclusions: "Paseo en quad 2h", groupPrice: "35 €", privatePrice: "80 €", pickUpTime: "9 AM / 2 PM" },
        { title: "Transporte + Camello 1H", inclusions: "Paseo en camello 1h", groupPrice: "30 €", privatePrice: "50 €", pickUpTime: "9 AM / 2 PM" },
        { title: "Transporte + Quad 2H + Caballo 1H", inclusions: "Quad 2h + paseo a caballo 1h", groupPrice: "60 €", privatePrice: "130 €", pickUpTime: "9 AM / 2 PM" },
        { title: "Transporte + Caballo 1h", inclusions: "Paseo a caballo 1h", groupPrice: "40 €", privatePrice: "85 €", pickUpTime: "9 AM / 2 PM" },
        { title: "Transporte + Buggy 2h", inclusions: "Aventura en buggy 2h", groupPrice: "50 €", privatePrice: "110 €", pickUpTime: "9 AM / 2 PM" },
      ],
    },
    "hot-air-balloon": {
      name: "Globo aerostático",
      shortDescription: "Vuelos al amanecer sobre los llanos de Palmeraie y pueblos bereberes con vistas a las montañas del Atlas, además de desayuno bereber.",
      description:
        "Disfruta de la magia de un vuelo en globo aerostático al amanecer sobre las llanuras de Palmeraie y los pueblos bereberes tradicionales. Contempla vistas panorámicas impresionantes del Atlas mientras la luz dorada ilumina el paisaje. Tras aterrizar, disfruta de un desayuno bereber tradicional en el corazón del campo.",
      inclusions: "Transporte + globo + desayuno",
      pickUpTime: "5:00 AM",
      duration: "Media jornada",
      highlights: [
        "Vuelo en globo al amanecer",
        "Vistas aéreas de Palmeraie y pueblos bereberes",
        "Panorama del Atlas",
        "Desayuno bereber tradicional",
      ],
    },
    "ouzoud-waterfalls": {
      name: "Cascadas de Ouzoud",
      shortDescription: "Excursión de día con un recorrido panorámico de 3 horas, caminata guiada por cascadas de 110 metros, avistamiento de monos, paseo en barco opcional y almuerzo con vistas.",
      description:
        "Recorre el campo marroquí en un trayecto panorámico de 3 horas hasta las magníficas cascadas de Ouzoud, las cascadas más altas del norte de África con 110 metros. Haz una caminata guiada junto a las cataratas, observa monos magot en su hábitat natural, disfruta de un paseo en barco opcional y saborea un almuerzo con vistas espectaculares.",
      inclusions: "Transporte + guía + barco",
      pickUpTime: "8:00 AM",
      duration: "Jornada completa",
      highlights: [
        "Cascadas de 110 metros",
        "Avistamiento de monos magot",
        "Caminata guiada junto a las cascadas",
        "Barco opcional y almuerzo con vistas",
      ],
    },
    "ourika-valley": {
      name: "Valle de Ourika",
      shortDescription: "Visita casas bereberes, explora mercados locales semanales, camina hasta siete cascadas y relájate junto al río.",
      description:
        "Escápate al hermoso Valle de Ourika en el Atlas. Visita casas bereberes tradicionales para aprender sobre la vida local, explora mercados semanales vibrantes, camina hasta siete cascadas y relájate junto al río rodeado por un paisaje montañoso impresionante.",
      inclusions: "Transporte + guía",
      pickUpTime: "9:00 AM",
      duration: "Jornada completa",
      highlights: [
        "Visitas a casas bereberes tradicionales",
        "Exploración del mercado local semanal",
        "Senderismo hasta siete cascadas",
        "Relájate junto al río de la montaña",
      ],
    },
    essaouira: {
      name: "Essaouira",
      shortDescription: "Excursión costera con paradas en cooperativas de aceite de argán, tiempo libre en la medina y murallas, y cena de marisco junto al mar.",
      description:
        "Dirígete a la costa atlántica para pasar un día en la encantadora ciudad fortificada de Essaouira. Visita cooperativas de aceite de argán para ver cómo se elabora el famoso aceite marroquí, disfruta de tiempo libre para explorar la medina declarada Patrimonio de la Humanidad y las murallas históricas, y cena con marisco fresco junto al mar.",
      inclusions: "Transporte",
      pickUpTime: "8:00 AM",
      duration: "Jornada completa",
      highlights: [
        "Visitas a cooperativas de aceite de argán",
        "Tiempo libre en la medina y murallas UNESCO",
        "Cena de marisco junto al mar",
        "Paisajes atlánticos costeros",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "Ouarzazate y Aït Ben Haddou",
      shortDescription: "Recorrido panorámico por el paso de Tizi n'Tichka, visita guiada a la Kasbah Aït Ben Haddou declarada Patrimonio de la Humanidad y Kasbah Taourirt o Estudios de cine.",
      description:
        "Viaja por el dramático paso montañoso de Tizi n'Tichka hasta la icónica Kasbah Aït Ben Haddou, Patrimonio Mundial de la UNESCO y escenario de incontables películas. Disfruta de una visita guiada a la antigua fortaleza de adobe y después visita la Kasbah Taourirt o los famosos estudios de cine de Ouarzazate, la Hollywood de África.",
      inclusions: "Transporte + guía",
      pickUpTime: "7:00 AM",
      duration: "Jornada completa",
      highlights: [
        "Recorrido panorámico por Tizi n'Tichka",
        "Visita guiada a la Kasbah Aït Ben Haddou",
        "Visita a la Kasbah Taourirt",
        "Estudios de cine de Ouarzazate",
      ],
    },
    imlil: {
      name: "Imlil (Atlas)",
      shortDescription: "Escapa a un pueblo bereber al pie del monte Toubkal con caminata ligera o paseo a mula y un almuerzo tradicional familiar.",
      description:
        "Retírate a Imlil, un pintoresco pueblo bereber al pie del monte Toubkal, la montaña más alta del norte de África. Disfruta de una caminata ligera o paseo a mula por huertos de nogal y senderos de montaña, y experimenta la auténtica hospitalidad bereber con un almuerzo tradicional compartido con una familia local.",
      inclusions: "Transporte + guía + almuerzo",
      pickUpTime: "9:00 AM",
      duration: "Jornada completa",
      highlights: [
        "Pueblo bereber al pie del monte Toubkal",
        "Senderismo ligero o paseo a mula",
        "Almuerzo tradicional con una familia local",
        "Paisajes impresionantes del Atlas",
      ],
    },
    "cooking-class": {
      name: "Clase de cocina",
      shortDescription: "Compra ingredientes frescos en el mercado y prepara platos tradicionales — tagine, couscous y té de menta — con una familia local.",
      description:
        "Sumérgete en la cocina marroquí con una clase práctica. Empieza en el mercado local comprando ingredientes frescos con tu anfitrión y luego aprende a preparar platos tradicionales — tagine, couscous y una taza de té de menta — en casa de una familia local.",
      inclusions: "Compra + clase + comida",
      pickUpTime: "10:00 AM",
      duration: "Media jornada",
      highlights: [
        "Compra de ingredientes frescos en el mercado",
        "Preparación práctica de tagine y couscous",
        "Aprende el arte del té de menta marroquí",
        "Cocina con una familia local en su casa",
      ],
    },
    "chez-ali": {
      name: "Cena espectáculo Chez Ali",
      shortDescription: "Noche de cocina marroquí bajo tiendas tradicionales con folklore, músicos Gnawa y espectáculo ecuestre.",
      description:
        "Disfruta de una noche inolvidable en Chez Ali, un espectacular escenario de cena fuera de Marrakech. Cena cocina marroquí tradicional servida bajo grandes tiendas decoradas y luego disfruta de un vibrante espectáculo con folklore, músicos Gnawa y la emocionante Fantasia ecuestre.",
      inclusions: "Transporte + cena y espectáculo",
      pickUpTime: "20:00",
      duration: "Noche",
      highlights: [
        "Cena marroquí bajo tiendas tradicionales",
        "Actuaciones de folklore",
        "Músicos Gnawa",
        "Espectáculo ecuestre Fantasia",
      ],
    },
    "desert-chegaga": {
      name: "Desierto Chegaga (3 días / 2 noches)",
      shortDescription: "Pasa por Tizi n'Tichka, Agdz, valle de Draa, M'hamid y Foum Zguid con estancia en guesthouse y campamento con música nómada.",
      description:
        "Embarcate en una aventura de 3 días y 2 noches por el sur de Marruecos. Cruza el paso de Tizi n'Tichka, visita Agdz y el verde valle de Draa, llega a las dunas de M'hamid y regresa por la remota carretera de Foum Zguid. Pernocta en una guesthouse y un campamento del desierto con paseo en camello y música nómada alrededor de la hoguera.",
      inclusions: "Transporte + guía + camello + hotel/campamento (cena + desayuno)",
      pickUpTime: "7:00 AM",
      duration: "3 días / 2 noches",
      highlights: [
        "Tizi n'Tichka, Agdz y valle de Draa",
        "Dunas de M'hamid y carretera de Foum Zguid",
        "Guesthouse y campamento del desierto",
        "Paseo en camello y música nómada",
      ],
    },
    "desert-merzouga": {
      name: "Desierto Merzouga (3 días / 2 noches)",
      shortDescription: "Pasa por Dades Gorge, Todra Gorge y dunas Erg Chebbi con paseo en camello y estancia en campamento del desierto.",
      description:
        "Recorre algunos de los paisajes más espectaculares de Marruecos en este viaje de 3 días y 2 noches. Viaja por la dramática Dades Gorge y la imponente Todra Gorge, luego llega a las dunas doradas Erg Chebbi cerca de Merzouga. Disfruta de un paseo en camello hacia el Sahara y pasa la noche en un campamento bajo las estrellas.",
      inclusions: "Transporte + guía + camello + hotel/campamento (cena + desayuno)",
      pickUpTime: "7:00 AM",
      duration: "3 días / 2 noches",
      highlights: [
        "Dades Gorge y Todra Gorge",
        "Dunas doradas de Erg Chebbi",
        "Paseo en camello hacia el Sahara",
        "Campamento del desierto bajo las estrellas",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "Del norte al sur: el descubrimiento definitivo de Marruecos en 11 días",
      shortDescription:
        "Un viaje privado desde Tánger por Chefchaouen, Fez, el Sáhara y Ait Ben Haddou hasta Marrakech.",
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
      name: "Guida locale privata esperta a Marrakech",
      shortDescription:
        "Esplora Marrakech con una guida locale nata e cresciuta in città, poliglotta e profonda conoscitrice del luogo. Vivi un'esperienza su misura, dalla medina e i souk agli angoli nascosti fuori dai percorsi più battuti.",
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
      shortDescription: "Scegli un pacchetto desertico con quad, cammello, accesso alla piscina o esperienze a cena.",
      description:
        "A breve distanza da Marrakech, il roccioso deserto di Agafay offre un'esperienza straordinaria con una varietà di attività. Fai un giro in cammello tra il paesaggio desertico, vivi l'adrenalina del quad tra terreno accidentato e goditi il tempo in piscina oppure una cena tradizionale e uno spettacolo sotto le stelle.",
      inclusions: "Trasporto + attività",
      pickUpTime: "9:00 / 14:00 / 15:00",
      duration: "Mezza / giornata intera",
      highlights: [
        "Scegli il tuo pacchetto preferito ad Agafay",
        "Accesso piscina e opzioni di cena nel deserto",
        "Esperienze quad, cammello e spettacolo serale",
        "Orari di ritiro flessibili durante tutto il giorno",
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
      name: "Palmeraie",
      shortDescription: "Scegli un'avventura nel Palm Grove con opzioni quad, cammello, buggy o cavallo.",
      description:
        "Esplora la lussureggiante Palmeraie — la vasta oasi di Marrakech — in un'avventura di mezza giornata. Scegli tra quad, buggy, trekking in cammello attraverso l'oasi o passeggiate a cavallo tra sentieri ombreggiati. Un mix perfetto di adrenalina e bellezza naturale appena fuori città.",
      inclusions: "Trasporto + attività",
      pickUpTime: "9:00 / 14:00",
      duration: "Mezza giornata",
      highlights: [
        "Avventure in quad e cammello nella palmeraie",
        "Disponibili esperienze buggy e cavallo",
        "Partenze flessibili per escursioni di mezza giornata",
        "Combinazione ideale tra adrenalina e natura scenica",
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
      shortDescription: "Voli all'alba sopra le pianure di Palmeraie e villaggi berberi con vista sulle montagne dell'Atlas, più colazione berbera.",
      description:
        "Vivi la magia di un volo in mongolfiera all'alba sopra le pianure di Palmeraie e i tradizionali villaggi berberi. Ammira panorami mozzafiato sulle montagne dell'Atlas mentre la luce dorata illumina il paesaggio. Dopo l'atterraggio, goditi una colazione berbera tradizionale nel cuore della campagna.",
      inclusions: "Trasporto + mongolfiera + colazione",
      pickUpTime: "5:00 AM",
      duration: "Mezza giornata",
      highlights: [
        "Volo in mongolfiera all'alba",
        "Vista aerea di Palmeraie e villaggi berberi",
        "Panorama delle montagne dell'Atlas",
        "Colazione berbera tradizionale",
      ],
    },
    "ouzoud-waterfalls": {
      name: "Cascate di Ouzoud",
      shortDescription: "Giornata con un viaggio panoramico di 3 ore, trekking guidato lungo cascate di 110 metri, osservazione di scimmie, battello opzionale e pranzo con vista.",
      description:
        "Attraversa la campagna marocchina in un viaggio panoramico di 3 ore fino alle magnifiche cascate di Ouzoud, le cascate più alte del Nord Africa con 110 metri. Fai un trekking guidato lungo le cascate, osserva le scimmie berbere nel loro habitat naturale, goditi un giro in barca opzionale e assapora un pranzo con una vista mozzafiato.",
      inclusions: "Trasporto + guida + barca",
      pickUpTime: "8:00 AM",
      duration: "Giornata intera",
      highlights: [
        "Cascate di 110 metri",
        "Osservazione di scimmie berbere",
        "Trekking guidato lungo le cascate",
        "Barca opzionale e pranzo con vista",
      ],
    },
    "ourika-valley": {
      name: "Valle di Ourika",
      shortDescription: "Visita case berbere, esplora i mercati locali settimanali, cammina fino a sette cascate e rilassati sul fiume.",
      description:
        "Fuggi verso la bella Valle di Ourika nelle montagne dell'Atlas. Visita case berbere tradizionali per conoscere la vita locale, esplora i vivaci mercati settimanali, cammina fino a sette cascate e rilassati sulle rive del fiume circondato da uno scenario montano spettacolare.",
      inclusions: "Trasporto + guida",
      pickUpTime: "9:00 AM",
      duration: "Giornata intera",
      highlights: [
        "Visite alle case berbere tradizionali",
        "Esplorazione del mercato locale settimanale",
        "Caminata fino a sette cascate",
        "Relax sul fiume di montagna",
      ],
    },
    essaouira: {
      name: "Essaouira",
      shortDescription: "Giornata costiera con soste alle cooperative dell'olio d'argan, tempo libero nella medina e sulle mura, e cena di pesce sul mare.",
      description:
        "Dirigiti verso la costa atlantica per passare una giornata nella bella cittadina fortificata di Essaouira. Fai una sosta nelle cooperative dell'olio d'argan per vedere come viene prodotto il famoso olio marocchino, goditi del tempo libero per esplorare la medina patrimonio UNESCO e le fortificazioni storiche, e cena con pesce fresco sul mare.",
      inclusions: "Trasporto",
      pickUpTime: "8:00 AM",
      duration: "Giornata intera",
      highlights: [
        "Visite alle cooperative dell'olio d'argan",
        "Tempo libero nella medina e sulle mura UNESCO",
        "Cena di pesce sul mare",
        "Paesaggi costieri atlantici",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      name: "Ouarzazate e Aït Ben Haddou",
      shortDescription: "Percorso panoramico sul passo di Tizi n'Tichka, visita guidata della Kasbah UNESCO Aït Ben Haddou e Kasbah Taourirt o Studios cinematografici.",
      description:
        "Attraversa il suggestivo passo montano di Tizi n'Tichka per raggiungere la iconica Kasbah Aït Ben Haddou, patrimonio mondiale UNESCO e set di innumerevoli film. Goditi una visita guidata della fortezza antica in fango e poi visita la Kasbah Taourirt o i famosi studi cinematografici di Ouarzazate, Hollywood dell'Africa.",
      inclusions: "Trasporto + guida",
      pickUpTime: "7:00 AM",
      duration: "Giornata intera",
      highlights: [
        "Percorso panoramico sul passo di Tizi n'Tichka",
        "Visita guidata della Kasbah Aït Ben Haddou",
        "Visita alla Kasbah Taourirt",
        "Studi cinematografici di Ouarzazate",
      ],
    },
    imlil: {
      name: "Imlil (Monti Atlas)",
      shortDescription: "Fuggi in un villaggio berbero ai piedi del Monte Toubkal con escursione leggera o passeggiata su mulo e pranzo familiare tradizionale.",
      description:
        "Ritirati a Imlil, un pittoresco villaggio berbero ai piedi del Monte Toubkal, la vetta più alta del Nord Africa. Goditi un'escursione leggera o una passeggiata a mulo tra i frutteti di noci e i sentieri montani, e sperimenta l'autentica ospitalità berbera con un pranzo tradizionale condiviso con una famiglia locale.",
      inclusions: "Trasporto + guida + pranzo",
      pickUpTime: "9:00 AM",
      duration: "Giornata intera",
      highlights: [
        "Villaggio berbero ai piedi del Monte Toubkal",
        "Escursione leggera o passeggiata a mulo",
        "Pranzo tradizionale con una famiglia locale",
        "Panorami mozzafiato dell'Atlas",
      ],
    },
    "cooking-class": {
      name: "Lezione di cucina",
      shortDescription: "Compra ingredienti freschi al mercato e prepara piatti tradizionali — tagine, couscous e tè alla menta — con una famiglia locale.",
      description:
        "Immergiti nella cucina marocchina con una lezione pratica. Inizia al mercato locale acquistando ingredienti freschi insieme all'host, poi impara a preparare piatti tradizionali — tagine, couscous e il perfetto tè alla menta — nella casa di una famiglia locale.",
      inclusions: "Shopping + lezione + cibo",
      pickUpTime: "10:00 AM",
      duration: "Mezza giornata",
      highlights: [
        "Shopping di ingredienti freschi al mercato",
        "Preparazione pratica di tagine e couscous",
        "Impara l'arte del tè alla menta marocchino",
        "Cucina con una famiglia locale a casa sua",
      ],
    },
    "chez-ali": {
      name: "Cena spettacolo Chez Ali",
      shortDescription: "Serata di cucina marocchina sotto tende tradizionali con folklore, musicisti Gnawa e spettacoli equestres.",
      description:
        "Passa una serata indimenticabile a Chez Ali, un suggestivo locale di spettacolo fuori Marrakech. Cena cucina marocchina tradizionale servita sotto grandi tende decorate, poi goditi uno spettacolo vibrante con folklore, musicisti Gnawa e la spettacolare Fantasia equestre.",
      inclusions: "Trasporto + cena & spettacolo",
      pickUpTime: "20:00",
      duration: "Serata",
      highlights: [
        "Cena marocchina sotto tende tradizionali",
        "Spettacoli folkloristici",
        "Musicisti Gnawa",
        "Spettacolo equestre Fantasia",
      ],
    },
    "desert-chegaga": {
      name: "Deserto Chegaga (3 giorni / 2 notti)",
      shortDescription: "Attraversa Tizi n'Tichka, Agdz, valle del Draa, M'hamid e Foum Zguid con pernottamento in guesthouse e campo del deserto con musica nomade.",
      description:
        "Intraprendi un'avventura nel deserto di 3 giorni e 2 notti nel sud del Marocco. Attraversa il passo di Tizi n'Tichka, visita Agdz e la rigogliosa valle del Draa, raggiungi le dune di M'hamid e torna lungo la remota strada di Foum Zguid. Pernotta in una guesthouse e in un campo del deserto, con trekking in cammello e musica nomade attorno al fuoco.",
      inclusions: "Trasporto + guida + cammello + hotel/campo (cena + colazione)",
      pickUpTime: "7:00 AM",
      duration: "3 giorni / 2 notti",
      highlights: [
        "Tizi n'Tichka, Agdz e valle del Draa",
        "Dune di M'hamid e strada di Foum Zguid",
        "Guesthouse e campo del deserto",
        "Trekking in cammello e musica nomade",
      ],
    },
    "desert-merzouga": {
      name: "Deserto Merzouga (3 giorni / 2 notti)",
      shortDescription: "Attraversa Dades Gorge, Todra Gorge e le dune Erg Chebbi con trekking in cammello e pernottamento in campo del deserto.",
      description:
        "Viaggia attraverso alcuni dei paesaggi più spettacolari del Marocco in questo tour di 3 giorni e 2 notti. Attraversa la spettacolare Dades Gorge e la maestosa Todra Gorge, poi raggiungi le dune dorate di Erg Chebbi vicino a Merzouga. Goditi un trekking a cammello nel Sahara e passa la notte in un campo del deserto sotto le stelle.",
      inclusions: "Trasporto + guida + cammello + hotel/campo (cena + colazione)",
      pickUpTime: "7:00 AM",
      duration: "3 giorni / 2 notti",
      highlights: [
        "Dades Gorge e Todra Gorge",
        "Dune dorate di Erg Chebbi",
        "Trekking in cammello nel Sahara",
        "Campo del deserto sotto le stelle",
      ],
    },
    "ultimate-11-day-moroccan-discovery": {
      name: "Da nord a sud: la scoperta definitiva del Marocco in 11 giorni",
      shortDescription:
        "Un viaggio privato da Tangeri attraverso Chefchaouen, Fes, il Sahara e Ait Ben Haddou fino a Marrakech.",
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
