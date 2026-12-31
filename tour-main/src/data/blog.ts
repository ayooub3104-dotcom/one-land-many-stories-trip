// Travel guides for the blog. Each post links to the tours it talks about.
// Facts (distances, heights, seasons) were checked against travel and reference sources in December 2026.

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

/** Translated text of a post (structure must match the English post). */
export type BlogTranslation = {
  title: string;
  description: string;
  imageAlt: string;
  intro: string;
  sections: BlogSection[];
  faq: { q: string; a: string }[];
};

export type BlogPost = {
  slug: string;
  title: string; // H1
  metaTitle: string; // <title>, under 60 characters
  description: string; // meta description, 110-160 characters
  date: string; // ISO date
  updated?: string; // ISO date of the last real change to the text
  image: string;
  imageAlt: string;
  readMinutes: number;
  intro: string;
  sections: BlogSection[];
  faq: { q: string; a: string }[];
  relatedTours: string[]; // tour ids
};

export const blogPosts: BlogPost[] = [
  {
    slug: "best-day-trips-from-marrakech",
    metaTitle: "Best Day Trips from Marrakech: 8 Ideas & Prices",
    date: "2026-12-22",
    image: "/images/ouzoud-waterfalls-5.webp",
    readMinutes: 5,
    relatedTours: ["agafay-desert", "ouzoud-waterfalls", "ourika-valley", "imlil", "essaouira", "ouarzazate-ait-ben-haddou", "hot-air-balloon", "palmeraie"],
    title: "Best Day Trips from Marrakech: 8 Ideas with Distances and Prices",
    description:
      "The best day trips from Marrakech compared: Agafay, Ourika, Imlil, Ouzoud, Essaouira and Ait Ben Haddou, with distance, driving time and price from 20 €.",
    imageAlt: "Ouzoud waterfalls, one of the best day trips from Marrakech",
    intro:
      "Desert, waterfalls, mountains or ocean: within a few hours of Marrakech the scenery changes completely. Our team is based in Marrakech and runs these trips. Here is how far each one is, what it costs with us and who it suits.",
    sections: [
      {
        heading: "Quick comparison",
        paragraphs: [
          "Prices are per person in a small group, as shown on our tour pages. Private trips are also available.",
        ],
        list: [
          "Agafay desert: about 30 km, 45 minutes. From 30 €. Best for sunset, quad, camels and dinner.",
          "Ourika Valley: 30 to 60 km, 1 to 1.5 hours. 20 €. Best for families and a first taste of the Atlas.",
          "Imlil: about 64 km, 1.5 to 2 hours. 40 €, lunch included. Best for walking and mountain views.",
          "Ouzoud waterfalls: about 150 km, 2.5 to 3 hours. 20 €. Best for nature and wild monkeys.",
          "Essaouira: about 185 km, 2 h 45 to 3 hours. 20 €. Best for the ocean, seafood and a calm medina.",
          "Ait Ben Haddou and Ouarzazate: about 190 km, 3 h 45. 30 €. Best for kasbahs and cinema fans.",
          "Hot air balloon: sunrise flight close to the city. 75 €, breakfast included. Best for a special occasion.",
          "Palmeraie: on the edge of Marrakech, half a day. From 30 €. Best when you have only a few hours.",
        ],
      },
      {
        heading: "If you only have half a day",
        paragraphs: [
          "Choose Agafay or the Palmeraie. In Agafay, the evening packages start at 3 PM, so you can visit the medina in the morning and have dinner in the desert the same day. The balloon also works well: you are back before lunch.",
        ],
      },
      {
        heading: "Ourika, Imlil or Ouzoud?",
        paragraphs: [
          "All three are about nature, but the day feels different. Ourika is the closest and the easiest. Imlil is higher, quieter and better for walking, with lunch at a family home. Ouzoud has the most spectacular waterfall, but you spend 5 to 6 hours on the road.",
          "With small children, we suggest Ourika. For hikers, Imlil. For photos, Ouzoud in spring, when the water is strongest.",
        ],
      },
      {
        heading: "Can you see the Sahara in one day?",
        paragraphs: [
          "No. The big dunes of Merzouga are about 560 km away, 8 to 10 hours by road. If you only have one day, Agafay gives you a stone desert close to the city. For real sand dunes, plan at least 3 days and 2 nights.",
        ],
      },
      {
        heading: "When to go",
        paragraphs: [
          "October to May is the best period for most trips. In summer, go towards the mountains or the ocean, which are cooler. In winter, the days are often sunny but the desert and the Atlas get cold as soon as the sun goes down.",
          "Around Christmas, New Year and Easter, places go quickly: book a few days ahead if you can.",
        ],
      },
      {
        heading: "How to book",
        paragraphs: [
          "Choose your trip, your date and the number of people on the tour page. The message opens in WhatsApp, and we confirm availability and the price before you pay. Pickup is at your hotel or riad in Marrakech.",
        ],
      },
    ],
    faq: [
      { q: "What is the best day trip from Marrakech?", a: "For most visitors it is Agafay for the desert atmosphere, Ouzoud for nature and Essaouira for the ocean. With one single day and little time in the car, choose Agafay." },
      { q: "Which day trip is the cheapest?", a: "Ourika, Ouzoud and Essaouira start at 20 € per person in a small group." },
      { q: "Which day trip is the closest to Marrakech?", a: "The Palmeraie is on the edge of the city, and Agafay is about 45 minutes away." },
    ],
  },
  {
    slug: "agafay-desert-vs-merzouga",
    title: "Agafay Desert vs Merzouga: Which Moroccan Desert Should You Choose?",
    metaTitle: "Agafay Desert vs Merzouga: Which One to Choose?",
    description:
      "Agafay or Merzouga? Compare distance, landscape, activities and how many days you need to pick the right Moroccan desert trip from Marrakech.",
    date: "2026-12-14",
    image: "/images/desert-merzouga-3.webp",
    imageAlt: "Sunset dinner on the Erg Chebbi dunes near Merzouga",
    readMinutes: 6,
    intro:
      "Almost every traveller in Marrakech asks us the same question: should I go to the Agafay Desert or to the Sahara at Merzouga? Both are beautiful, but they are very different trips. Here is an honest comparison to help you choose.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "If you only have one free day, choose Agafay. If you dream of tall golden sand dunes and a night under the Saharan stars, and you can give it at least three days, choose Merzouga.",
        ],
      },
      {
        heading: "Distance and travel time",
        paragraphs: [
          "Agafay is roughly 30 to 40 km southwest of Marrakech, so you reach it in about 45 minutes to an hour by car. You can leave after lunch and be back in the city for dinner.",
          "Merzouga and the Erg Chebbi dunes are around 560 km from Marrakech, which means 8 to 10 hours of driving over the High Atlas. That is why the trip is always split over several days, with stops at the Dades and Todra gorges on the way.",
        ],
      },
      {
        heading: "Landscape: stone desert or sand dunes?",
        paragraphs: [
          "Agafay is a stone desert: rolling, moon-like hills of rock and dust, with the snowy peaks of the Atlas Mountains on the horizon on clear days. It feels wild and peaceful, but there are no big sand dunes.",
          "Erg Chebbi is the classic Sahara you see in films. Its orange dunes rise up to about 150 metres and change colour from gold to deep red at sunrise and sunset.",
        ],
      },
      {
        heading: "What you can do",
        paragraphs: ["Both deserts offer camel rides, but the rest of the experience is different."],
        list: [
          "Agafay: quad biking, buggies, short camel rides, a pool day, and dinner with a show under the stars.",
          "Merzouga: a longer camel trek into the dunes, a night in a desert camp, Berber music around the fire, sandboarding and a sunrise from the top of a dune.",
        ],
      },
      {
        heading: "When to go",
        paragraphs: [
          "Spring and autumn are the most comfortable seasons for both. In summer, choose early morning or late afternoon in Agafay, and be ready for very hot days in Merzouga. In winter, desert nights get cold, so bring a warm layer.",
        ],
      },
      {
        heading: "What about Chegaga?",
        paragraphs: [
          "Erg Chegaga, reached through M'hamid, is wilder and less visited than Merzouga. It is a great choice if you prefer quiet and remote landscapes, and our 3-day Chegaga trip crosses the Tizi n'Tichka pass and the Draa Valley on the way.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Agafay a real desert?",
        a: "Yes, but it is a stone desert, not a sand desert. You will see rocky hills rather than dunes.",
      },
      {
        q: "Can I visit Merzouga in one day from Marrakech?",
        a: "Not realistically. The drive alone takes 8 to 10 hours each way, so plan at least 3 days and 2 nights.",
      },
      {
        q: "Which is better for families with young children?",
        a: "Agafay, because the drive is short and you can choose a half day with a pool and an easy camel ride.",
      },
    ],
    relatedTours: ["agafay-desert", "desert-merzouga", "desert-chegaga"],
  },
  {
    slug: "marrakech-to-merzouga-desert-trip",
    title: "Marrakech to Merzouga: How Many Days, Route and What You'll See",
    metaTitle: "Marrakech to Merzouga: Days, Route & Stops",
    description:
      "Planning a Sahara trip from Marrakech? How far Merzouga is, how many days you need, the best stops on the route and when to go.",
    date: "2026-12-14",
    image: "/images/desert-chegaga-1.webp",
    imageAlt: "Camel trek across the Sahara dunes at sunset",
    readMinutes: 6,
    intro:
      "A night in the Sahara is the highlight of many trips to Morocco. The road from Marrakech to Merzouga is long, but it is also one of the most beautiful drives in the country. Here is how to plan it.",
    sections: [
      {
        heading: "How far is Merzouga from Marrakech?",
        paragraphs: [
          "The dunes of Erg Chebbi, next to the village of Merzouga, are about 560 km from Marrakech. Without stops, the drive takes 8 to 10 hours on winding mountain roads.",
        ],
      },
      {
        heading: "How many days do you need?",
        paragraphs: [
          "Three days and two nights is the minimum we recommend. It lets you break the drive, sleep one night on the way and one night in a desert camp, and still enjoy the scenery instead of only watching it from the window.",
          "If you have more time, a longer loop that also includes Fes, Chefchaouen and the imperial cities is a great way to see the whole country.",
        ],
      },
      {
        heading: "The best stops on the way",
        paragraphs: ["The road is as rewarding as the destination. These are the highlights most travellers remember:"],
        list: [
          "Tizi n'Tichka pass (about 2,260 m): the high road across the Atlas Mountains, with huge views and Berber villages.",
          "Ait Ben Haddou: the famous fortified village, a UNESCO World Heritage site and a filming location for many movies.",
          "Dades Gorge: red cliffs, winding roads and kasbahs along the river.",
          "Todra Gorge: narrow canyon walls up to several hundred metres high.",
          "Erg Chebbi: a camel ride at sunset, dinner and music at the camp, and sunrise over the dunes.",
        ],
      },
      {
        heading: "When is the best time to go?",
        paragraphs: [
          "From October to April the temperatures are pleasant during the day. Summer days in the desert are very hot, and winter nights can drop close to freezing, so always pack a warm layer for the evening.",
        ],
      },
      {
        heading: "Why go with a local team?",
        paragraphs: [
          "Driving 560 km of mountain roads, finding a good camp and arranging the camels on your own takes a lot of energy. On a guided trip, your transport, guide, hotel and desert camp are organised for you, so you can just enjoy the road.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I fly to the desert instead?",
        a: "There are domestic flights to Errachidia, about an hour from Merzouga, but you would miss the Atlas Mountains, the gorges and Ait Ben Haddou.",
      },
      {
        q: "Where do you sleep in the desert?",
        a: "In a desert camp in the dunes, with tents, dinner and traditional music around the fire.",
      },
      {
        q: "Is the camel ride difficult?",
        a: "No. It is a slow walk led by a camel driver, suitable for most people.",
      },
    ],
    relatedTours: ["desert-merzouga", "fes-desert-marrakech-10-nights", "ultimate-11-day-moroccan-discovery"],
  },
  {
    slug: "hot-air-balloon-marrakech-guide",
    title: "Hot Air Balloon Ride in Marrakech: What to Expect, Best Time and Tips",
    metaTitle: "Hot Air Balloon Marrakech: What to Expect & Tips",
    description:
      "Everything about a sunrise hot air balloon ride in Marrakech: pick-up time, flight length, best season, what to wear and the Berber breakfast.",
    date: "2026-12-14",
    image: "/images/hot-air-balloon-1.webp",
    imageAlt: "Hot air balloons over the desert near Marrakech at sunrise",
    readMinutes: 5,
    intro:
      "Floating silently over the Palmeraie while the sun rises behind the Atlas Mountains is one of the most magical things you can do in Marrakech. Here is what the morning really looks like.",
    sections: [
      {
        heading: "A very early start",
        paragraphs: [
          "Balloons fly at sunrise, when the air is calm. Pick-up from your hotel is very early, around 5:00 in the morning on our tour, so plan an early night before.",
          "At the launch site you watch the crew inflate the balloon with huge burners, which is a show in itself.",
        ],
      },
      {
        heading: "How long is the flight?",
        paragraphs: [
          "The flight itself usually lasts between 45 minutes and an hour, depending on the wind. The whole experience, with transfers and breakfast, takes most of the morning, and you are back at your hotel before lunch.",
        ],
      },
      {
        heading: "What you will see",
        paragraphs: [
          "From the basket you see the palm groves, small Berber villages, the desert plains and, on clear days, the snowy peaks of the Atlas Mountains in the distance. The light at sunrise makes everything glow gold and pink.",
        ],
      },
      {
        heading: "Best time of year",
        paragraphs: [
          "The main season runs from autumn to spring, when skies are clear and mornings are cool. Flights can still run in summer, but it is hot once the sun is up. Flights may be cancelled if the wind is too strong, for safety.",
        ],
      },
      {
        heading: "Practical tips",
        paragraphs: [],
        list: [
          "Wear layers: it is cold before sunrise and warm after landing.",
          "Bring a phone or camera with a strap so you do not drop it.",
          "Comfortable shoes: you climb in and out of a basket.",
          "Ask about a private basket if you are celebrating a proposal or an anniversary.",
        ],
      },
    ],
    faq: [
      {
        q: "Is a balloon ride safe?",
        a: "Flights are made by licensed pilots and only take off when the weather is suitable.",
      },
      {
        q: "Is breakfast included?",
        a: "On our tour, yes: a traditional Berber breakfast after landing.",
      },
      {
        q: "Can children fly?",
        a: "Usually yes, if they are tall enough to see over the basket. Ask us before booking.",
      },
    ],
    relatedTours: ["hot-air-balloon", "palmeraie", "agafay-desert"],
  },
  {
    slug: "ouzoud-waterfalls-day-trip",
    title: "Ouzoud Waterfalls Day Trip from Marrakech: Monkeys, Boat Ride and Tips",
    metaTitle: "Ouzoud Waterfalls from Marrakech: Day Trip Guide",
    description:
      "Plan your day trip to the 110-metre Ouzoud Waterfalls: drive time from Marrakech, Barbary monkeys, the boat ride and what to bring.",
    date: "2026-12-14",
    image: "/images/ouzoud-waterfalls-4.webp",
    imageAlt: "The Ouzoud Waterfalls in the Middle Atlas",
    readMinutes: 5,
    intro:
      "The Ouzoud Waterfalls are the tallest falls in Morocco and one of the best day trips from Marrakech. Green olive groves, rainbows in the spray and wild monkeys: here is how to plan your visit.",
    sections: [
      {
        heading: "Where are the Ouzoud Waterfalls?",
        paragraphs: [
          "The falls are in the Azilal province, about 150 km northeast of Marrakech. The drive takes around 2.5 to 3 hours through countryside and small villages, so it is a full-day trip.",
        ],
      },
      {
        heading: "How high are the falls?",
        paragraphs: [
          "The water drops about 110 metres in several stages into the El Abid river gorge. After the rainy season and in spring, the flow is at its strongest.",
        ],
      },
      {
        heading: "Meeting the Barbary macaques",
        paragraphs: [
          "Wild Barbary macaques, Morocco's only native monkeys, live in the trees around the falls and are used to visitors. They are fun to watch, but please do not feed them: it is bad for their health and can make them aggressive. Keep sunglasses and loose items in your bag.",
        ],
      },
      {
        heading: "The walk and the boat ride",
        paragraphs: [
          "A path with steps leads down through olive trees to the bottom of the falls, with viewpoints all along the way. At the bottom, small colourful boats can take you close to the falling water for an unforgettable photo. Lunch with a view of the falls is the perfect way to end the visit.",
        ],
      },
      {
        heading: "What to bring",
        paragraphs: [],
        list: [
          "Good walking shoes: the paths have many steps.",
          "A light jacket for the spray near the falls.",
          "Cash in dirhams for the boat ride and small purchases.",
          "Water and sun protection in summer.",
        ],
      },
    ],
    faq: [
      {
        q: "How long is the day trip?",
        a: "Most of the day. We leave Marrakech at 8:00 in the morning and return in the evening.",
      },
      {
        q: "Can you swim at Ouzoud?",
        a: "Some visitors swim in the pools at the bottom, but currents can be strong, so be careful and follow local advice.",
      },
      {
        q: "Is the walk hard?",
        a: "It is a moderate walk with many steps. Take your time and stop at the viewpoints.",
      },
    ],
    relatedTours: ["ouzoud-waterfalls", "ourika-valley", "imlil"],
  },
  {
    slug: "imlil-atlas-mountains-day-trip",
    title: "Things to Do in Imlil: Walks, Villages and Mount Toubkal",
    metaTitle: "Things to Do in Imlil: Walks, Villages & Toubkal",
    description:
      "Visit Imlil, the Berber village at the foot of Mount Toubkal: drive time from Marrakech, easy hikes, mule rides and lunch with a local family.",
    date: "2026-12-14",
    updated: "2026-12-29",
    image: "/images/imlil-atlas-mountains-1.webp",
    imageAlt: "Imlil village and the High Atlas Mountains",
    readMinutes: 5,
    intro:
      "Less than two hours from the noise of Marrakech, the village of Imlil sits in a green valley at the foot of North Africa's highest mountain. It is the easiest way to experience the real High Atlas in one day.",
    sections: [
      {
        heading: "Where is Imlil?",
        paragraphs: [
          "Imlil is about 64 km south of Marrakech, at around 1,740 metres above sea level. The drive takes about 1.5 to 2 hours, and the temperature drops as you climb, which feels wonderful on a hot day.",
        ],
      },
      {
        heading: "How to get to Imlil from Marrakech",
        paragraphs: [
          "By shared taxi, take a grand taxi from Marrakech to Asni, then a second one from Asni to Imlil. It is the cheapest way, but taxis leave when they are full, so allow extra time for the return.",
          "By car, the road is paved all the way, with many bends in the last part. With an organised day trip, you are picked up at your hotel or riad, and the guide and lunch are included.",
        ],
      },
      {
        heading: "Mount Toubkal",
        paragraphs: [
          "Imlil is the starting point for climbing Jebel Toubkal, which at 4,167 metres is the highest peak in North Africa. Climbing the summit takes two days, but you do not need to be a mountaineer to enjoy the area: a day in Imlil is about the valley, the villages and the views.",
        ],
      },
      {
        heading: "What to do on a day trip",
        paragraphs: [],
        list: [
          "Easy hikes through walnut and apple orchards and terraced fields.",
          "A mule ride if you prefer to save your legs.",
          "Visiting small Berber villages built from earth and stone.",
          "A traditional lunch shared with a local family in their home.",
        ],
      },
      {
        heading: "Best time to visit",
        paragraphs: [
          "Spring is green and full of blossom, summer is cooler than Marrakech, and autumn has beautiful light. In winter the peaks are covered in snow, so bring warm clothes.",
        ],
      },
      {
        heading: "Why visit with a guide",
        paragraphs: [
          "The trails are not always marked, and the best experience comes from the people who live there. A local guide takes you on the right path for your level and introduces you to Berber families and their way of life.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need to be fit?",
        a: "No. The walks on our day trip are light, and you can choose a mule ride instead.",
      },
      {
        q: "Can I climb Toubkal in one day?",
        a: "It is very demanding. Most people take two days with a night in a mountain refuge.",
      },
      {
        q: "What should I wear?",
        a: "Comfortable walking shoes, layers and a hat. It is cooler in the mountains than in Marrakech.",
      },
    ],
    relatedTours: ["imlil", "ourika-valley", "ouzoud-waterfalls"],
  },
  {
    slug: "local-guide-marrakech",
    title: "Do You Need a Guide in Marrakech? When It Helps and What It Costs",
    metaTitle: "Do You Need a Guide in Marrakech? Honest Answer",
    description:
      "Why a private local guide makes your first day in the Marrakech medina easier: souks, history, food, how to avoid getting lost, and what it costs.",
    date: "2026-12-14",
    updated: "2026-12-29",
    image: "/images/essaouira-6.webp",
    imageAlt: "A busy street in a Moroccan medina",
    readMinutes: 5,
    intro:
      "The Marrakech medina is a maze of narrow alleys, busy souks and hidden courtyards. It is exciting, but it can also be overwhelming on your first day. Here is why many travellers start their trip with a local guide.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "No, you do not need a guide to visit Marrakech. The main square, the Koutoubia and the large souks are easy to find, and the medina is lively during the day.",
          "A guide helps most on your first day, if you have little time, if you want to understand what you see, or if you travel with children. After a few hours with someone who knows the alleys, the rest of your stay is easier on your own.",
        ],
      },
      {
        heading: "You will not get lost",
        paragraphs: [
          "Maps and phone signals are not always reliable inside the medina. A guide who grew up there knows the shortcuts, the quiet streets and the way back to your riad, so you can enjoy the walk instead of checking your phone.",
        ],
      },
      {
        heading: "You see the stories, not just the streets",
        paragraphs: [
          "Palaces, madrasas, old fondouks and the different souks of leather, spices and metal all have a history. A local guide brings them to life and shows you places most visitors walk past.",
        ],
      },
      {
        heading: "Shopping and food with confidence",
        paragraphs: [
          "A guide helps you understand fair prices and the art of bargaining, and shows you where locals actually eat. Street food is one of the best parts of Marrakech when you know what to try.",
        ],
      },
      {
        heading: "Half day or full day?",
        paragraphs: [
          "A half day is perfect for the main highlights of the medina. A full day lets you add gardens, food stops and a slower pace. Our guides are born and raised in Marrakech and speak several languages, including English, French, Spanish and Arabic.",
        ],
      },
      {
        heading: "Tips for choosing a guide",
        paragraphs: [],
        list: [
          "Book in advance with a trusted company instead of accepting offers in the street.",
          "Agree on the duration and the price before you start.",
          "Tell the guide what you love: history, shopping, food or photography.",
          "Ask for a private tour if you want the itinerary built around you.",
        ],
      },
    ],
    faq: [
      {
        q: "How much does a guide cost?",
        a: "With us, a private local guide costs 60 € for a half day and 120 € for a full day.",
      },
      {
        q: "Does the guide also go outside Marrakech?",
        a: "This tour focuses on Marrakech only. For day trips, see our Agafay, Ourika, Imlil or Ouzoud tours.",
      },
      {
        q: "Which languages do guides speak?",
        a: "English, French, Spanish, Arabic and more.",
      },
    ],
    relatedTours: ["private-local-guide-marrakech", "cooking-class", "palmeraie"],
  },
  {
    slug: "spain-to-morocco-chefchaouen-sahara",
    title: "From Spain to Morocco: Chefchaouen, Fes and the Sahara in 10 to 12 Days",
    metaTitle: "Spain to Morocco: Chefchaouen, Fes & Sahara Route",
    description:
      "Coming from southern Spain? A 10 to 12-day Morocco route from Tangier to Chefchaouen, Fes, the Sahara and Marrakech, with distances, ferry and season tips.",
    date: "2026-12-23",
    image: "/images/fes-1.webp",
    readMinutes: 3,
    imageAlt: "Blue houses of Chefchaouen on the hillside in the Rif mountains",
    intro:
      "Many travellers spend a week in Andalusia, then cross to Morocco. The usual tours start in Marrakech or Casablanca and leave Chefchaouen out. If you arrive by ferry, it is easier to start in the north and finish in Marrakech. Here is how the route works, day by day.",
    sections: [
      {
        heading: "Can you cover it in 10 to 12 days?",
        paragraphs: [
          "Yes, if you travel in one direction and do not come back to where you started. Tangier to Marrakech through Chefchaouen, Fes and the desert is a line, not a loop, so no day is lost on the way back.",
          "With less than 9 days, drop either Chefchaouen or the Sahara. Trying to see both means spending most of the trip in the car.",
        ],
      },
      {
        heading: "Crossing from Spain",
        paragraphs: [
          "The ferry from Tarifa arrives in Tangier city and takes about one hour. Ferries from Algeciras usually go to Tanger Med, a large port about 45 km outside the city, so allow time for the transfer.",
          "Strong wind can delay or cancel the Tarifa ferry. Do not plan a long drive for the same day, and spend your first night in Tangier.",
        ],
      },
      {
        heading: "The route, with distances",
        paragraphs: [
          "These are normal driving times without stops:",
        ],
        list: [
          "Tangier to Chefchaouen: about 110 km, 2 hours.",
          "Chefchaouen to Fes: about 200 km, 3.5 to 4 hours. The Akchour waterfalls are near the start of the day.",
          "Fes to Merzouga: about 460 km, 7 to 8 hours, through Ifrane, Midelt and the Ziz Valley.",
          "Merzouga to the Dades Valley: through the Todra Gorge, an easy day.",
          "Dades to Marrakech: a full day, with Ait Ben Haddou and the Tizi n'Tichka pass.",
        ],
      },
      {
        heading: "How many nights in each place",
        paragraphs: [
          "For 11 days, this split works well: 1 night in Tangier, 1 in Chefchaouen, 2 in Fes, 2 around Merzouga, 1 in the Dades Valley and 3 in Marrakech.",
          "The second night in the desert is worth it. After the long drive from Fes, you get a full day in the dunes instead of leaving at sunrise.",
        ],
      },
      {
        heading: "February, March and Ramadan",
        paragraphs: [
          "In February and March the desert is pleasant by day and cold at night. Chefchaouen and the Rif are green but often rainy, so bring a waterproof jacket.",
          "In 2027, Ramadan is expected from about 8 February to 9 March. You can still travel: hotels serve food all day, but many small restaurants open only after sunset, and evenings are lively.",
        ],
      },
      {
        heading: "Private driver, group tour or public transport?",
        paragraphs: [
          "Tangier, Chefchaouen and Fes are linked by bus, and it is a cheap way to travel. After Fes, the desert part is hard without a car: long distances and few connections.",
          "Small-group tours with fixed dates rarely start in Tangier. For this route, a private trip with a driver is the simplest choice, and the price per person drops when you travel with friends.",
        ],
      },
    ],
    faq: [
      { q: "Is it better to start in Tangier or in Casablanca?", a: "If you come from southern Spain, Tangier. You avoid a flight and you are 2 hours from Chefchaouen." },
      { q: "Can I fly home from Marrakech?", a: "Yes. Marrakech has many direct flights to Europe, so book the return from there and not from Tangier." },
      { q: "Do I need a visa for Morocco?", a: "Many nationalities can enter without a visa for a short stay, but Morocco is not in the Schengen area. Check the rule for your passport before you book." },
    ],
    relatedTours: ["ultimate-11-day-moroccan-discovery", "fes-desert-marrakech-10-nights", "desert-merzouga"],
  },
];

export const getBlogPost = (slug: string) => blogPosts.find((post) => post.slug === slug);
