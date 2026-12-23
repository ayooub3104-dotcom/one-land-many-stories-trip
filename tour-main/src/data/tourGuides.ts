// Practical information shown on the day-tour pages: distance, how the day goes, tips.
// Distances and driving times were checked against travel guides in December 2026.
// The programme only repeats what the tour itself includes (see tours.ts).
import type { LanguageCode } from "../lang";

export type TourGuide = {
  /** Heading above the description, with the words people search for. */
  heading: string;
  distance?: string;
  drive?: string;
  plan: string[];
  tips: string[];
};

type GuideUi = { distance: string; drive: string; plan: string; tips: string; guides: string; howFar: (place: string) => string };

export const guideUi: Record<LanguageCode, GuideUi> = {
  en: { distance: "Distance", drive: "Drive each way", plan: "How the day goes", tips: "Good to know before you go", guides: "Read before you go", howFar: (p) => `${p}: how far is it from Marrakech?` },
  fr: { distance: "Distance", drive: "Trajet (aller)", plan: "Déroulement de la journée", tips: "Bon à savoir avant de partir", guides: "À lire avant de partir", howFar: (p) => `${p} : à quelle distance de Marrakech ?` },
  es: { distance: "Distancia", drive: "Trayecto (ida)", plan: "Cómo es el día", tips: "Qué saber antes de ir", guides: "Lee antes de ir", howFar: (p) => `${p}: ¿a qué distancia está de Marrakech?` },
  it: { distance: "Distanza", drive: "Tragitto (andata)", plan: "Come si svolge la giornata", tips: "Da sapere prima di partire", guides: "Da leggere prima di partire", howFar: (p) => `${p}: quanto dista da Marrakech?` },
  ar: { distance: "المسافة", drive: "مدة الطريق ذهابًا", plan: "برنامج اليوم", tips: "نصائح قبل الانطلاق", guides: "اقرأ قبل رحلتك", howFar: (p) => `${p}: كم تبعد عن مراكش؟` },
};

export const tourGuides: Record<LanguageCode, Record<string, TourGuide>> = {
  en: {
    "agafay-desert": {
      heading: "Agafay desert tour from Marrakech",
      distance: "about 30 km",
      drive: "about 45 minutes",
      plan: [
        "We pick you up at your hotel or riad in Marrakech: 9 AM for pool and lunch, 9 AM or 2 PM for a single activity, 3 PM for the evening packages.",
        "You drive out of the city into a landscape of stone hills, with the Atlas Mountains on the horizon on clear days.",
        "You do the activities of your package: quad, camel ride, or time by the pool.",
        "With an evening package, you stay for sunset, dinner and the show, then we drive you back to Marrakech.",
      ],
      tips: [
        "Agafay is a stone desert, not a sand desert. For big dunes, look at our 3-day Merzouga or Chegaga trips.",
        "For the quad, wear closed shoes, long trousers and sunglasses: the tracks are dusty.",
        "Evenings are cold from November to March, so bring a jacket even if the afternoon is warm.",
        "Short on time? The 1-hour camel or 2-hour quad packages leave you the rest of the day in Marrakech.",
      ],
    },
    "ouzoud-waterfalls": {
      heading: "Ouzoud waterfalls day trip from Marrakech",
      distance: "about 150 km",
      drive: "2.5 to 3 hours",
      plan: [
        "Pickup at 8 AM in Marrakech, then a scenic drive through the countryside.",
        "Guided walk along the 110-metre falls, from the top viewpoints down to the river.",
        "Time to watch the wild Barbary macaques, and an optional boat ride to the foot of the falls.",
        "Lunch with a view of the water, then the drive back to Marrakech.",
      ],
      tips: [
        "Wear shoes with a good grip: the path has many steps and can be wet near the falls.",
        "Keep food in your bag. The monkeys are wild and quick, and feeding them is bad for them.",
        "The flow is strongest in spring, after the winter rain.",
        "Lunch and the boat ride are paid on site: carry some cash in dirhams.",
      ],
    },
    "ourika-valley": {
      heading: "Ourika Valley day trip from Marrakech",
      distance: "30 to 60 km, depending on how far up you go",
      drive: "about 1 to 1.5 hours",
      plan: [
        "Pickup at 9 AM in Marrakech, then the road climbs along the river into the Atlas.",
        "Visit to a traditional Berber house to see how families live in the valley.",
        "Local market, on market days, and walk towards the seven waterfalls with the guide.",
        "Time to relax by the river before returning to Marrakech.",
      ],
      tips: [
        "The walk to the waterfalls crosses rocks: closed shoes are better than sandals.",
        "It is cooler than Marrakech all year. Bring an extra layer in winter.",
        "You can stop at the first waterfall if you prefer an easy walk; the next ones are steeper.",
        "Ourika is one of the closest mountain trips, so it suits families and short stays.",
      ],
    },
    essaouira: {
      heading: "Essaouira day trip from Marrakech",
      distance: "about 185 km",
      drive: "2 h 45 to 3 hours",
      plan: [
        "Pickup at 8 AM in Marrakech and drive west towards the Atlantic.",
        "Stop at an argan oil cooperative to see how the oil is made.",
        "Free time in the UNESCO-listed medina, on the ramparts and at the fishing port.",
        "Time for a seafood lunch by the sea, then the return to Marrakech.",
      ],
      tips: [
        "Essaouira is windy nearly all year: bring a jacket, even in summer.",
        "It is a day at your own pace. Lunch is not included, so you choose where to eat.",
        "The medina is calmer than in Marrakech and easy to visit on foot.",
        "If you want to swim or surf, one night on site is better than a day trip.",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      heading: "Ait Ben Haddou and Ouarzazate day trip from Marrakech",
      distance: "about 190 km to Ouarzazate",
      drive: "about 3 h 45, with the mountain pass",
      plan: [
        "Early pickup at 7 AM, then the road over the Tizi n'Tichka pass in the High Atlas.",
        "Guided visit of the Ait Ben Haddou kasbah, a UNESCO World Heritage site seen in many films.",
        "Continue to Ouarzazate for Kasbah Taourirt or the cinema studios.",
        "Drive back over the Atlas to Marrakech in the evening.",
      ],
      tips: [
        "It is a long day with many bends. If you get car sick, take something before leaving.",
        "In winter the pass can be cold or snowy: bring a warm jacket.",
        "The walk to the top of the ksar has steps, so wear comfortable shoes.",
        "If you have three days, the Merzouga trip crosses the same mountains and adds the Sahara.",
      ],
    },
    imlil: {
      heading: "Imlil day trip from Marrakech: Atlas Mountains",
      distance: "about 64 km",
      drive: "1.5 to 2 hours",
      plan: [
        "Pickup at 9 AM in Marrakech, then the drive south into the High Atlas.",
        "Arrival in Imlil, at around 1,700 metres, at the foot of Mount Toubkal (4,167 m).",
        "Light hike, or mule ride, through walnut trees and mountain villages with the guide.",
        "Traditional lunch at the home of a local family, then the return to Marrakech.",
      ],
      tips: [
        "This is a walk, not the climb of Toubkal: no special fitness is needed.",
        "Bring trainers or hiking shoes, sun cream and a warm layer. It is much cooler than Marrakech.",
        "Transport, guide and lunch are included in the price.",
        "Tell us if you prefer the mule or a shorter route, for example with children.",
      ],
    },
    "hot-air-balloon": {
      heading: "Hot air balloon ride in Marrakech at sunrise",
      plan: [
        "Pickup at 5 AM at your hotel or riad, so you arrive before sunrise.",
        "You watch the crew inflate the balloon while the sky gets lighter.",
        "Sunrise flight over the plains and Berber villages, facing the Atlas Mountains.",
        "After landing, a traditional Berber breakfast, then the drive back. You are free for the rest of the day.",
      ],
      tips: [
        "It is cold before sunrise, above all in winter: dress in layers and wear closed shoes.",
        "Flights depend on the wind. For your safety, the pilot can cancel or move a flight.",
        "Book it at the start of your stay, so there is still time for another date if the weather changes.",
        "Pregnant travellers and people with recent surgery or back problems should ask us first.",
      ],
    },
    "private-local-guide-marrakech": {
      heading: "Private local guide in Marrakech: half day or full day",
      plan: [
        "You tell us on WhatsApp what you like: history, food, shopping, photography, hidden corners.",
        "Your guide, born and raised in Marrakech, plans the walk with you.",
        "Half day: a good first look at the medina and the souks. Full day: more time for monuments, food and quieter districts.",
        "You set the pace. The visit is private, only for your group.",
      ],
      tips: [
        "Half day 60 €, full day 120 €. The price is for the guide.",
        "Do it on your first day: you will find your way in the medina much more easily afterwards.",
        "Mornings are calmer in the souks and better for photos.",
        "Wear comfortable shoes and clothes that cover shoulders and knees.",
      ],
    },
  },
  fr: {
    "agafay-desert": {
      heading: "Excursion dans le désert d'Agafay depuis Marrakech",
      distance: "environ 30 km",
      drive: "environ 45 minutes",
      plan: [
        "Nous venons vous chercher à votre hôtel ou riad : 9h pour la formule piscine et déjeuner, 9h ou 14h pour une seule activité, 15h pour les formules du soir.",
        "Vous quittez la ville pour un paysage de collines de pierre, avec l'Atlas à l'horizon par temps clair.",
        "Vous profitez des activités de votre formule : quad, balade à dos de chameau ou piscine.",
        "Avec une formule du soir, vous restez pour le coucher du soleil, le dîner et le spectacle, puis nous vous ramenons à Marrakech.",
      ],
      tips: [
        "Agafay est un désert de pierre, pas de sable. Pour les grandes dunes, voyez nos circuits de 3 jours à Merzouga ou Chegaga.",
        "Pour le quad : chaussures fermées, pantalon long et lunettes de soleil, car les pistes sont poussiéreuses.",
        "Les soirées sont froides de novembre à mars : prenez une veste, même si l'après-midi est doux.",
        "Peu de temps ? Les formules 1h de chameau ou 2h de quad vous laissent le reste de la journée à Marrakech.",
      ],
    },
    "ouzoud-waterfalls": {
      heading: "Excursion aux cascades d'Ouzoud depuis Marrakech",
      distance: "environ 150 km",
      drive: "2h30 à 3 heures",
      plan: [
        "Départ à 8h de Marrakech, puis une belle route à travers la campagne.",
        "Marche guidée le long des chutes de 110 mètres, des points de vue jusqu'à la rivière.",
        "Observation des macaques de Barbarie en liberté, et tour en barque en option au pied des chutes.",
        "Déjeuner avec vue sur l'eau, puis retour à Marrakech.",
      ],
      tips: [
        "Mettez des chaussures qui accrochent : il y a beaucoup de marches et le sol est humide près des chutes.",
        "Gardez la nourriture dans votre sac. Les singes sont sauvages et rapides, et les nourrir leur fait du mal.",
        "Le débit est le plus fort au printemps, après les pluies d'hiver.",
        "Le déjeuner et la barque se paient sur place : prévoyez des dirhams en espèces.",
      ],
    },
    "ourika-valley": {
      heading: "Excursion dans la vallée de l'Ourika depuis Marrakech",
      distance: "30 à 60 km selon l'endroit de la vallée",
      drive: "environ 1h à 1h30",
      plan: [
        "Départ à 9h de Marrakech, puis la route monte le long de la rivière vers l'Atlas.",
        "Visite d'une maison berbère traditionnelle pour découvrir la vie dans la vallée.",
        "Marché local, les jours de souk, et marche vers les sept cascades avec le guide.",
        "Détente au bord de la rivière avant le retour à Marrakech.",
      ],
      tips: [
        "Le chemin des cascades passe sur des rochers : préférez des chaussures fermées aux sandales.",
        "Il fait plus frais qu'à Marrakech toute l'année. Prévoyez une couche de plus en hiver.",
        "Vous pouvez vous arrêter à la première cascade ; les suivantes sont plus raides.",
        "C'est l'une des sorties en montagne les plus proches, idéale en famille ou pour un court séjour.",
      ],
    },
    essaouira: {
      heading: "Excursion à Essaouira depuis Marrakech",
      distance: "environ 185 km",
      drive: "2h45 à 3 heures",
      plan: [
        "Départ à 8h de Marrakech, direction l'Atlantique.",
        "Arrêt dans une coopérative d'huile d'argan pour voir la fabrication.",
        "Temps libre dans la médina classée à l'UNESCO, sur les remparts et au port de pêche.",
        "Déjeuner de poisson face à la mer si vous le souhaitez, puis retour à Marrakech.",
      ],
      tips: [
        "Il y a du vent presque toute l'année : prenez une veste, même en été.",
        "C'est une journée à votre rythme. Le déjeuner n'est pas inclus : vous choisissez où manger.",
        "La médina est plus calme que celle de Marrakech et se visite facilement à pied.",
        "Pour la plage ou le surf, une nuit sur place vaut mieux qu'une seule journée.",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      heading: "Excursion à Aït Ben Haddou et Ouarzazate depuis Marrakech",
      distance: "environ 190 km jusqu'à Ouarzazate",
      drive: "environ 3h45, par le col",
      plan: [
        "Départ à 7h, puis la route du col du Tizi n'Tichka dans le Haut Atlas.",
        "Visite guidée de la kasbah d'Aït Ben Haddou, classée à l'UNESCO et décor de nombreux films.",
        "Suite vers Ouarzazate : kasbah Taourirt ou studios de cinéma.",
        "Retour à Marrakech en soirée par l'Atlas.",
      ],
      tips: [
        "La journée est longue et la route sinueuse. Si vous êtes malade en voiture, prenez vos précautions.",
        "En hiver, il peut faire froid ou neiger au col : emportez une veste chaude.",
        "La montée au sommet du ksar se fait par des marches : chaussures confortables conseillées.",
        "Avec trois jours, le circuit de Merzouga traverse les mêmes montagnes et ajoute le Sahara.",
      ],
    },
    imlil: {
      heading: "Excursion à Imlil depuis Marrakech : montagnes de l'Atlas",
      distance: "environ 64 km",
      drive: "1h30 à 2 heures",
      plan: [
        "Départ à 9h de Marrakech, puis la route vers le sud et le Haut Atlas.",
        "Arrivée à Imlil, à environ 1 700 mètres, au pied du Toubkal (4 167 m).",
        "Marche facile, ou balade à dos de mule, entre les noyers et les villages avec le guide.",
        "Déjeuner traditionnel chez une famille du village, puis retour à Marrakech.",
      ],
      tips: [
        "C'est une balade, pas l'ascension du Toubkal : pas besoin d'être sportif.",
        "Prenez des baskets ou chaussures de marche, de la crème solaire et un vêtement chaud. Il fait bien plus frais qu'à Marrakech.",
        "Le transport, le guide et le déjeuner sont inclus dans le prix.",
        "Dites-nous si vous préférez la mule ou un parcours plus court, avec des enfants par exemple.",
      ],
    },
    "hot-air-balloon": {
      heading: "Vol en montgolfière à Marrakech au lever du soleil",
      plan: [
        "Prise en charge à 5h à votre hôtel ou riad, pour arriver avant le lever du soleil.",
        "Vous assistez au gonflage du ballon pendant que le ciel s'éclaircit.",
        "Vol au lever du soleil au-dessus des plaines et des villages berbères, face à l'Atlas.",
        "Après l'atterrissage, petit-déjeuner berbère, puis retour. Le reste de la journée est à vous.",
      ],
      tips: [
        "Il fait froid avant l'aube, surtout en hiver : habillez-vous en couches et portez des chaussures fermées.",
        "Les vols dépendent du vent. Pour votre sécurité, le pilote peut annuler ou reporter.",
        "Réservez-le au début de votre séjour, pour garder une autre date possible si la météo change.",
        "Femmes enceintes, opération récente ou problèmes de dos : demandez-nous conseil avant de réserver.",
      ],
    },
    "private-local-guide-marrakech": {
      heading: "Guide local privé à Marrakech : demi-journée ou journée",
      plan: [
        "Vous nous dites sur WhatsApp ce que vous aimez : histoire, cuisine, shopping, photo, coins cachés.",
        "Votre guide, né et élevé à Marrakech, prépare la balade avec vous.",
        "Demi-journée : une belle découverte de la médina et des souks. Journée : plus de temps pour les monuments, la cuisine et les quartiers calmes.",
        "Vous choisissez le rythme. La visite est privée, uniquement pour votre groupe.",
      ],
      tips: [
        "Demi-journée 60 €, journée 120 €. C'est le prix du guide.",
        "Faites-la le premier jour : vous vous repérerez beaucoup mieux ensuite dans la médina.",
        "Le matin, les souks sont plus calmes et la lumière est meilleure pour les photos.",
        "Prévoyez des chaussures confortables et une tenue qui couvre les épaules et les genoux.",
      ],
    },
  },
  es: {
    "agafay-desert": {
      heading: "Excursión al desierto de Agafay desde Marrakech",
      distance: "unos 30 km",
      drive: "unos 45 minutos",
      plan: [
        "Te recogemos en tu hotel o riad: a las 9:00 para piscina y almuerzo, a las 9:00 o 14:00 para una sola actividad, y a las 15:00 para los paquetes de tarde y noche.",
        "Sales de la ciudad hacia un paisaje de colinas de piedra, con el Atlas al fondo en los días claros.",
        "Haces las actividades de tu paquete: quad, paseo en camello o piscina.",
        "Con un paquete de noche te quedas a ver el atardecer, la cena y el espectáculo, y después te llevamos a Marrakech.",
      ],
      tips: [
        "Agafay es un desierto de piedra, no de arena. Para las grandes dunas, mira nuestros viajes de 3 días a Merzouga o Chegaga.",
        "Para el quad, lleva zapato cerrado, pantalón largo y gafas de sol: las pistas tienen mucho polvo.",
        "De noviembre a marzo las noches son frías: trae chaqueta aunque la tarde sea cálida.",
        "¿Poco tiempo? Los paquetes de 1 h de camello o 2 h de quad te dejan el resto del día en Marrakech.",
      ],
    },
    "ouzoud-waterfalls": {
      heading: "Excursión a las cascadas de Ouzoud desde Marrakech",
      distance: "unos 150 km",
      drive: "de 2 h 30 a 3 horas",
      plan: [
        "Recogida a las 8:00 en Marrakech y un bonito trayecto por el campo.",
        "Caminata guiada junto a las cascadas de 110 metros, desde los miradores hasta el río.",
        "Tiempo para ver los macacos de Berbería en libertad y paseo en barca opcional al pie de las cascadas.",
        "Almuerzo con vistas al agua y regreso a Marrakech.",
      ],
      tips: [
        "Lleva calzado con buen agarre: hay muchos escalones y el suelo está húmedo cerca del agua.",
        "Guarda la comida en la mochila. Los monos son salvajes y rápidos, y darles de comer les perjudica.",
        "El caudal es mayor en primavera, después de las lluvias de invierno.",
        "El almuerzo y la barca se pagan allí: lleva algo de efectivo en dírhams.",
      ],
    },
    "ourika-valley": {
      heading: "Excursión al valle de Ourika desde Marrakech",
      distance: "de 30 a 60 km, según la zona del valle",
      drive: "de 1 h a 1 h 30",
      plan: [
        "Recogida a las 9:00 en Marrakech; la carretera sube junto al río hacia el Atlas.",
        "Visita a una casa bereber tradicional para ver cómo se vive en el valle.",
        "Mercado local, los días de zoco, y caminata hacia las siete cascadas con el guía.",
        "Descanso junto al río antes de volver a Marrakech.",
      ],
      tips: [
        "El camino a las cascadas pasa por rocas: mejor zapato cerrado que sandalias.",
        "Hace más fresco que en Marrakech todo el año. En invierno trae una capa más.",
        "Puedes quedarte en la primera cascada; las siguientes tienen más pendiente.",
        "Es una de las salidas de montaña más cercanas, ideal para familias y estancias cortas.",
      ],
    },
    essaouira: {
      heading: "Excursión a Essaouira desde Marrakech",
      distance: "unos 185 km",
      drive: "de 2 h 45 a 3 horas",
      plan: [
        "Recogida a las 8:00 en Marrakech, rumbo al Atlántico.",
        "Parada en una cooperativa de aceite de argán para ver cómo se elabora.",
        "Tiempo libre en la medina, Patrimonio de la UNESCO, en las murallas y en el puerto pesquero.",
        "Tiempo para comer pescado junto al mar y regreso a Marrakech.",
      ],
      tips: [
        "Hace viento casi todo el año: trae chaqueta, incluso en verano.",
        "Es un día a tu ritmo. La comida no está incluida, así que eliges dónde comer.",
        "La medina es más tranquila que la de Marrakech y se recorre bien a pie.",
        "Para playa o surf, mejor dormir una noche allí que ir solo un día.",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      heading: "Excursión a Ait Ben Haddou y Ouarzazate desde Marrakech",
      distance: "unos 190 km hasta Ouarzazate",
      drive: "unas 3 h 45, por el puerto de montaña",
      plan: [
        "Recogida a las 7:00 y carretera del puerto de Tizi n'Tichka, en el Alto Atlas.",
        "Visita guiada a la kasbah de Ait Ben Haddou, Patrimonio de la UNESCO y escenario de muchas películas.",
        "Continuación a Ouarzazate: kasbah Taourirt o estudios de cine.",
        "Regreso a Marrakech por el Atlas al final del día.",
      ],
      tips: [
        "Es un día largo y con muchas curvas. Si te mareas en coche, tómate algo antes de salir.",
        "En invierno puede hacer mucho frío o nevar en el puerto: trae una chaqueta de abrigo.",
        "Se sube a lo alto del ksar por escalones: lleva calzado cómodo.",
        "Si tienes tres días, el viaje a Merzouga cruza las mismas montañas y añade el Sahara.",
      ],
    },
    imlil: {
      heading: "Excursión a Imlil desde Marrakech: montañas del Atlas",
      distance: "unos 64 km",
      drive: "de 1 h 30 a 2 horas",
      plan: [
        "Recogida a las 9:00 en Marrakech y carretera hacia el sur, al Alto Atlas.",
        "Llegada a Imlil, a unos 1.700 metros, al pie del Toubkal (4.167 m).",
        "Caminata suave, o paseo en mula, entre nogales y pueblos de montaña con el guía.",
        "Comida tradicional en casa de una familia local y regreso a Marrakech.",
      ],
      tips: [
        "Es un paseo, no la subida al Toubkal: no hace falta estar en forma.",
        "Trae zapatillas o botas, crema solar y una prenda de abrigo. Hace mucho más fresco que en Marrakech.",
        "El transporte, el guía y la comida están incluidos en el precio.",
        "Dinos si prefieres la mula o una ruta más corta, por ejemplo con niños.",
      ],
    },
    "hot-air-balloon": {
      heading: "Vuelo en globo en Marrakech al amanecer",
      plan: [
        "Recogida a las 5:00 en tu hotel o riad, para llegar antes del amanecer.",
        "Ves cómo el equipo infla el globo mientras se aclara el cielo.",
        "Vuelo al amanecer sobre las llanuras y los pueblos bereberes, frente al Atlas.",
        "Al aterrizar, desayuno bereber y regreso. Tienes libre el resto del día.",
      ],
      tips: [
        "Antes del amanecer hace frío, sobre todo en invierno: vístete por capas y con zapato cerrado.",
        "Los vuelos dependen del viento. Por seguridad, el piloto puede cancelar o cambiar el vuelo.",
        "Resérvalo al principio de tu estancia, para tener otra fecha si cambia el tiempo.",
        "Embarazo, operación reciente o problemas de espalda: consúltanos antes.",
      ],
    },
    "private-local-guide-marrakech": {
      heading: "Guía local privado en Marrakech: medio día o día completo",
      plan: [
        "Nos cuentas por WhatsApp qué te gusta: historia, comida, compras, fotografía, rincones escondidos.",
        "Tu guía, nacido y criado en Marrakech, prepara el recorrido contigo.",
        "Medio día: una buena primera visita a la medina y los zocos. Día completo: más tiempo para monumentos, comida y barrios tranquilos.",
        "Tú marcas el ritmo. La visita es privada, solo para tu grupo.",
      ],
      tips: [
        "Medio día 60 €, día completo 120 €. Es el precio del guía.",
        "Hazlo el primer día: después te orientarás mucho mejor en la medina.",
        "Por la mañana los zocos están más tranquilos y la luz es mejor para las fotos.",
        "Lleva calzado cómodo y ropa que cubra hombros y rodillas.",
      ],
    },
  },
  it: {
    "agafay-desert": {
      heading: "Escursione nel deserto di Agafay da Marrakech",
      distance: "circa 30 km",
      drive: "circa 45 minuti",
      plan: [
        "Ti veniamo a prendere in hotel o riad: alle 9:00 per piscina e pranzo, alle 9:00 o alle 14:00 per una sola attività, alle 15:00 per i pacchetti serali.",
        "Lasci la città per un paesaggio di colline di pietra, con l'Atlante all'orizzonte nelle giornate limpide.",
        "Fai le attività del tuo pacchetto: quad, giro in cammello o piscina.",
        "Con un pacchetto serale resti per il tramonto, la cena e lo spettacolo, poi ti riportiamo a Marrakech.",
      ],
      tips: [
        "Agafay è un deserto di pietra, non di sabbia. Per le grandi dune guarda i nostri viaggi di 3 giorni a Merzouga o Chegaga.",
        "Per il quad servono scarpe chiuse, pantaloni lunghi e occhiali da sole: le piste sono polverose.",
        "Da novembre a marzo le serate sono fredde: porta una giacca anche se il pomeriggio è mite.",
        "Poco tempo? I pacchetti da 1 ora di cammello o 2 ore di quad ti lasciano il resto della giornata a Marrakech.",
      ],
    },
    "ouzoud-waterfalls": {
      heading: "Escursione alle cascate di Ouzoud da Marrakech",
      distance: "circa 150 km",
      drive: "da 2 ore e mezza a 3 ore",
      plan: [
        "Partenza alle 8:00 da Marrakech e un bel tragitto in campagna.",
        "Passeggiata guidata lungo le cascate di 110 metri, dai punti panoramici fino al fiume.",
        "Tempo per osservare le bertucce in libertà e giro in barca facoltativo ai piedi delle cascate.",
        "Pranzo con vista sull'acqua e rientro a Marrakech.",
      ],
      tips: [
        "Porta scarpe con una buona suola: ci sono molti gradini e vicino all'acqua è bagnato.",
        "Tieni il cibo nello zaino. Le scimmie sono selvatiche e veloci, e dar loro da mangiare le danneggia.",
        "La portata è maggiore in primavera, dopo le piogge invernali.",
        "Pranzo e barca si pagano sul posto: porta un po' di contanti in dirham.",
      ],
    },
    "ourika-valley": {
      heading: "Escursione nella valle dell'Ourika da Marrakech",
      distance: "da 30 a 60 km, secondo il punto della valle",
      drive: "da 1 ora a 1 ora e mezza",
      plan: [
        "Partenza alle 9:00 da Marrakech; la strada sale lungo il fiume verso l'Atlante.",
        "Visita a una casa berbera tradizionale per scoprire la vita nella valle.",
        "Mercato locale, nei giorni di souk, e passeggiata verso le sette cascate con la guida.",
        "Relax in riva al fiume prima del rientro a Marrakech.",
      ],
      tips: [
        "Il sentiero per le cascate passa sulle rocce: meglio scarpe chiuse che sandali.",
        "È più fresco di Marrakech tutto l'anno. D'inverno porta uno strato in più.",
        "Puoi fermarti alla prima cascata; le successive sono più ripide.",
        "È una delle gite in montagna più vicine, ideale per famiglie e soggiorni brevi.",
      ],
    },
    essaouira: {
      heading: "Escursione a Essaouira da Marrakech",
      distance: "circa 185 km",
      drive: "da 2 ore e 45 a 3 ore",
      plan: [
        "Partenza alle 8:00 da Marrakech verso l'Atlantico.",
        "Sosta in una cooperativa di olio di argan per vedere la lavorazione.",
        "Tempo libero nella medina patrimonio UNESCO, sui bastioni e al porto dei pescatori.",
        "Tempo per un pranzo di pesce sul mare e rientro a Marrakech.",
      ],
      tips: [
        "C'è vento quasi tutto l'anno: porta una giacca anche d'estate.",
        "È una giornata al tuo ritmo. Il pranzo non è incluso, quindi scegli tu dove mangiare.",
        "La medina è più tranquilla di quella di Marrakech e si gira bene a piedi.",
        "Per il mare o il surf è meglio fermarsi una notte che andare in giornata.",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      heading: "Escursione ad Ait Ben Haddou e Ouarzazate da Marrakech",
      distance: "circa 190 km fino a Ouarzazate",
      drive: "circa 3 ore e 45, attraverso il passo",
      plan: [
        "Partenza alle 7:00 e strada del passo Tizi n'Tichka nell'Alto Atlante.",
        "Visita guidata della kasbah di Ait Ben Haddou, patrimonio UNESCO e set di molti film.",
        "Proseguimento per Ouarzazate: kasbah Taourirt o studi cinematografici.",
        "Rientro a Marrakech in serata attraverso l'Atlante.",
      ],
      tips: [
        "È una giornata lunga con molte curve. Se soffri l'auto, prendi qualcosa prima di partire.",
        "D'inverno sul passo può fare molto freddo o nevicare: porta una giacca pesante.",
        "Per salire in cima allo ksar ci sono gradini: scarpe comode.",
        "Se hai tre giorni, il viaggio a Merzouga attraversa le stesse montagne e aggiunge il Sahara.",
      ],
    },
    imlil: {
      heading: "Escursione a Imlil da Marrakech: monti dell'Atlante",
      distance: "circa 64 km",
      drive: "da 1 ora e mezza a 2 ore",
      plan: [
        "Partenza alle 9:00 da Marrakech verso sud, nell'Alto Atlante.",
        "Arrivo a Imlil, a circa 1.700 metri, ai piedi del Toubkal (4.167 m).",
        "Camminata facile, o giro a dorso di mulo, tra noci e villaggi di montagna con la guida.",
        "Pranzo tradizionale a casa di una famiglia del posto e rientro a Marrakech.",
      ],
      tips: [
        "È una passeggiata, non la salita del Toubkal: non serve essere allenati.",
        "Porta scarpe da ginnastica o da trekking, crema solare e qualcosa di caldo. È molto più fresco di Marrakech.",
        "Trasporto, guida e pranzo sono inclusi nel prezzo.",
        "Dicci se preferisci il mulo o un percorso più breve, per esempio con bambini.",
      ],
    },
    "hot-air-balloon": {
      heading: "Volo in mongolfiera a Marrakech all'alba",
      plan: [
        "Pick-up alle 5:00 in hotel o riad, per arrivare prima dell'alba.",
        "Guardi l'equipaggio gonfiare il pallone mentre il cielo si schiarisce.",
        "Volo all'alba sopra le pianure e i villaggi berberi, davanti all'Atlante.",
        "Dopo l'atterraggio, colazione berbera e rientro. Il resto della giornata è libero.",
      ],
      tips: [
        "Prima dell'alba fa freddo, soprattutto d'inverno: vestiti a strati e con scarpe chiuse.",
        "I voli dipendono dal vento. Per sicurezza il pilota può annullare o spostare il volo.",
        "Prenotalo all'inizio del soggiorno, così resta un'altra data se il tempo cambia.",
        "Gravidanza, interventi recenti o problemi alla schiena: chiedici prima di prenotare.",
      ],
    },
    "private-local-guide-marrakech": {
      heading: "Guida locale privata a Marrakech: mezza giornata o giornata intera",
      plan: [
        "Ci dici su WhatsApp cosa ti piace: storia, cucina, shopping, fotografia, angoli nascosti.",
        "La tua guida, nata e cresciuta a Marrakech, prepara il percorso con te.",
        "Mezza giornata: una bella prima visita di medina e souk. Giornata intera: più tempo per monumenti, cucina e quartieri tranquilli.",
        "Il ritmo lo scegli tu. La visita è privata, solo per il tuo gruppo.",
      ],
      tips: [
        "Mezza giornata 60 €, giornata intera 120 €. È il prezzo della guida.",
        "Falla il primo giorno: dopo ti orienterai molto meglio nella medina.",
        "Al mattino i souk sono più tranquilli e la luce è migliore per le foto.",
        "Porta scarpe comode e abiti che coprano spalle e ginocchia.",
      ],
    },
  },
  ar: {
    "agafay-desert": {
      heading: "رحلة إلى صحراء أغافي من مراكش",
      distance: "حوالي 30 كلم",
      drive: "حوالي 45 دقيقة",
      plan: [
        "نأخذكم من الفندق أو الرياض: الساعة 9 صباحًا لباقة المسبح والغداء، 9 صباحًا أو 2 بعد الزوال لنشاط واحد، و3 بعد الزوال للباقات المسائية.",
        "تغادرون المدينة نحو تلال حجرية، مع جبال الأطلس في الأفق عندما يكون الجو صافيًا.",
        "تستمتعون بأنشطة باقتكم: الكواد أو ركوب الجمال أو المسبح.",
        "مع الباقة المسائية تبقون لمشاهدة الغروب والعشاء والعرض، ثم نعيدكم إلى مراكش.",
      ],
      tips: [
        "أغافي صحراء حجرية وليست رملية. للكثبان الكبيرة اطلعوا على رحلاتنا لثلاثة أيام إلى مرزوكة أو شكاكة.",
        "للكواد: حذاء مغلق وسروال طويل ونظارات شمسية لأن المسالك مغبرة.",
        "الأمسيات باردة من نوفمبر إلى مارس، فأحضروا سترة.",
        "وقتكم قصير؟ باقة الجمال لساعة أو الكواد لساعتين تترك لكم بقية اليوم في مراكش.",
      ],
    },
    "ouzoud-waterfalls": {
      heading: "رحلة إلى شلالات أوزود من مراكش",
      distance: "حوالي 150 كلم",
      drive: "ساعتان ونصف إلى 3 ساعات",
      plan: [
        "الانطلاق الساعة 8 صباحًا من مراكش عبر طريق جميلة وسط البادية.",
        "جولة مع مرشد على طول الشلالات التي يبلغ ارتفاعها 110 أمتار، من المطلات إلى النهر.",
        "مشاهدة قرود المكاك البرية، وجولة بالقارب اختيارية أسفل الشلالات.",
        "غداء مع إطلالة على الماء ثم العودة إلى مراكش.",
      ],
      tips: [
        "البسوا حذاءً لا ينزلق: هناك درجات كثيرة والأرض مبللة قرب الشلالات.",
        "أبقوا الطعام داخل الحقيبة. القرود برية وسريعة، وإطعامها يضرها.",
        "يكون الماء أقوى في الربيع بعد أمطار الشتاء.",
        "الغداء والقارب يُدفعان في المكان: أحضروا بعض الدراهم نقدًا.",
      ],
    },
    "ourika-valley": {
      heading: "رحلة إلى وادي أوريكا من مراكش",
      distance: "من 30 إلى 60 كلم حسب المكان في الوادي",
      drive: "من ساعة إلى ساعة ونصف",
      plan: [
        "الانطلاق الساعة 9 صباحًا من مراكش، ثم تصعد الطريق مع النهر نحو الأطلس.",
        "زيارة منزل أمازيغي تقليدي للتعرف على الحياة في الوادي.",
        "السوق المحلي في أيام انعقاده، والمشي نحو الشلالات السبع مع المرشد.",
        "استراحة على ضفة النهر قبل العودة إلى مراكش.",
      ],
      tips: [
        "طريق الشلالات يمر فوق الصخور: الحذاء المغلق أفضل من الصندل.",
        "الجو أبرد من مراكش طوال السنة، فأحضروا لباسًا إضافيًا في الشتاء.",
        "يمكنكم التوقف عند الشلال الأول، فالبقية أكثر انحدارًا.",
        "من أقرب الرحلات الجبلية، ومناسبة للعائلات والإقامات القصيرة.",
      ],
    },
    essaouira: {
      heading: "رحلة إلى الصويرة من مراكش",
      distance: "حوالي 185 كلم",
      drive: "من ساعتين و45 دقيقة إلى 3 ساعات",
      plan: [
        "الانطلاق الساعة 8 صباحًا من مراكش نحو المحيط الأطلسي.",
        "توقف في تعاونية لزيت الأركان لمشاهدة طريقة صنعه.",
        "وقت حر في المدينة القديمة المصنفة لدى اليونسكو وعلى الأسوار وفي ميناء الصيد.",
        "وقت لتناول السمك قرب البحر ثم العودة إلى مراكش.",
      ],
      tips: [
        "الرياح موجودة طوال السنة تقريبًا: أحضروا سترة حتى في الصيف.",
        "يوم حسب إيقاعكم. الغداء غير مشمول، فتختارون أين تأكلون.",
        "المدينة القديمة أهدأ من مراكش وسهلة الزيارة مشيًا.",
        "للشاطئ أو ركوب الأمواج، ليلة هناك أفضل من يوم واحد.",
      ],
    },
    "ouarzazate-ait-ben-haddou": {
      heading: "رحلة إلى آيت بن حدو وورزازات من مراكش",
      distance: "حوالي 190 كلم إلى ورزازات",
      drive: "حوالي 3 ساعات و45 دقيقة عبر الممر الجبلي",
      plan: [
        "الانطلاق الساعة 7 صباحًا عبر ممر تيزي ن تيشكا في الأطلس الكبير.",
        "زيارة مع مرشد لقصبة آيت بن حدو المصنفة لدى اليونسكو والتي ظهرت في أفلام كثيرة.",
        "المتابعة إلى ورزازات: قصبة تاوريرت أو استوديوهات السينما.",
        "العودة إلى مراكش مساءً عبر الأطلس.",
      ],
      tips: [
        "اليوم طويل والطريق كثيرة المنعرجات. إن كنتم تتعبون في السيارة فخذوا احتياطكم.",
        "في الشتاء قد يكون الممر باردًا أو مثلجًا: أحضروا سترة دافئة.",
        "الصعود إلى أعلى القصر عبر درجات، فالبسوا حذاءً مريحًا.",
        "إن كانت لديكم ثلاثة أيام، فرحلة مرزوكة تعبر الجبال نفسها وتضيف الصحراء الكبرى.",
      ],
    },
    imlil: {
      heading: "رحلة إلى إمليل من مراكش: جبال الأطلس",
      distance: "حوالي 64 كلم",
      drive: "من ساعة ونصف إلى ساعتين",
      plan: [
        "الانطلاق الساعة 9 صباحًا من مراكش جنوبًا نحو الأطلس الكبير.",
        "الوصول إلى إمليل على ارتفاع حوالي 1700 متر عند سفح توبقال (4167 م).",
        "مشي خفيف أو ركوب البغال بين أشجار الجوز والقرى الجبلية مع المرشد.",
        "غداء تقليدي في بيت عائلة محلية ثم العودة إلى مراكش.",
      ],
      tips: [
        "هي نزهة وليست صعود توبقال: لا حاجة للياقة خاصة.",
        "أحضروا حذاءً رياضيًا وواقي شمس ولباسًا دافئًا، فالجو أبرد بكثير من مراكش.",
        "النقل والمرشد والغداء مشمولون في السعر.",
        "أخبرونا إن كنتم تفضلون البغال أو مسارًا أقصر، مثلًا مع الأطفال.",
      ],
    },
    "hot-air-balloon": {
      heading: "رحلة المنطاد في مراكش عند شروق الشمس",
      plan: [
        "نأخذكم الساعة 5 صباحًا من الفندق أو الرياض للوصول قبل الشروق.",
        "تشاهدون الفريق وهو ينفخ المنطاد بينما تضيء السماء.",
        "تحليق عند الشروق فوق السهول والقرى الأمازيغية أمام جبال الأطلس.",
        "بعد الهبوط فطور أمازيغي ثم العودة، وبقية اليوم لكم.",
      ],
      tips: [
        "الجو بارد قبل الشروق خصوصًا في الشتاء: البسوا طبقات وحذاءً مغلقًا.",
        "الرحلات مرتبطة بالرياح. حفاظًا على سلامتكم قد يلغي الطيار الرحلة أو يؤجلها.",
        "احجزوها في بداية إقامتكم ليبقى موعد آخر ممكنًا إذا تغير الطقس.",
        "الحوامل ومن أجروا عملية حديثًا أو لديهم مشاكل في الظهر: اسألونا قبل الحجز.",
      ],
    },
    "private-local-guide-marrakech": {
      heading: "مرشد محلي خاص في مراكش: نصف يوم أو يوم كامل",
      plan: [
        "تخبروننا عبر واتساب بما تحبون: التاريخ أو الأكل أو التسوق أو التصوير أو الأماكن المخفية.",
        "يحضّر معكم الجولة مرشد وُلد ونشأ في مراكش.",
        "نصف يوم: بداية جيدة لاكتشاف المدينة القديمة والأسواق. يوم كامل: وقت أكثر للمعالم والأكل والأحياء الهادئة.",
        "أنتم تختارون الإيقاع، والجولة خاصة بمجموعتكم فقط.",
      ],
      tips: [
        "نصف يوم 60 € ويوم كامل 120 €. هذا سعر المرشد.",
        "قوموا بها في اليوم الأول: ستتحركون بعدها بسهولة أكبر في المدينة القديمة.",
        "الأسواق أهدأ في الصباح والضوء أفضل للصور.",
        "البسوا حذاءً مريحًا وملابس تغطي الكتفين والركبتين.",
      ],
    },
  },
};
