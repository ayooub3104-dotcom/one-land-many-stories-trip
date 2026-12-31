// Texts for the home page, the booking box and the page titles, in every language.
// Everything here is written around what travellers type into Google in that language.
import type { LanguageCode } from "../lang";

export type FaqEntry = { question: string; answer: string };

type SiteText = {
  metaTitle: string;
  metaDescription: string;
  aboutHeading: string;
  aboutText: string;
  toursHeading: string;
  toursText: string;
  contactHeading: string;
  contactText: string;
  faqEyebrow: string;
  faqHeading: string;
  faqText: string;
  faqHelp: string;
  faqButton: string;
  faq: FaqEntry[];
  blogTitle: string;
  blogDescription: string;
  backToTours: string;
  highlights: string;
  duration: string;
  routeEyebrow: string;
  routeTitle: string;
  relatedTours: string;
  viewAllTours: string;
  optional: string;
  booking: {
    title: string;
    choosePackage: string;
    travellers: string;
    date: string;
    total: string;
    totalPrivate: (people: number) => string;
    onRequest: string;
    button: string;
    points: [string, string, string];
    from: string;
    perPerson: string;
    stickyButton: string;
    message: (d: { tour: string; pack?: string; type: string; date: string; people: number; price?: string }) => string;
    flexible: string;
  };
  notFound: { title: string; text: string; button: string };
  suggest: string;
};

export const siteText: Record<LanguageCode, SiteText> = {
  en: {
    metaTitle: "Marrakech Tours, Day Trips & Desert Trips | One Land",
    metaDescription:
      "Day trips from Marrakech from 20 €: Agafay desert, Ouzoud, Ourika, Essaouira, hot air balloon and Sahara tours. Hotel pickup, local team, book on WhatsApp.",
    aboutHeading: "Why Choose Our Private & Group Marrakech Tours",
    aboutText:
      "Desert adventures, mountain valleys and city visits with local guides, as a small group or fully private.",
    toursHeading: "Marrakech Day Trips, Desert Tours & Private Tours",
    toursText: "Day trips with hotel pickup, desert nights and multi-day Morocco tours, with clear prices.",
    contactHeading: "Book Your Tour from Marrakech",
    contactText: "Tell us your date and how many you are. We confirm availability and the final price on WhatsApp.",
    faqEyebrow: "Common questions",
    faqHeading: "Questions About Our Marrakech Tours",
    faqText: "What travellers ask us most before booking.",
    faqHelp: "Can't find your answer? Our team in Marrakech is here to help.",
    faqButton: "Contact us about your tour",
    faq: [
      {
        question: "What desert tours do you offer from Marrakech?",
        answer:
          "Agafay, the rocky desert close to Marrakech, is a half or full-day trip with camel, quad, pool or dinner and show. For the big Sahara dunes, we run 3-day / 2-night trips to Merzouga and Chegaga.",
      },
      {
        question: "Do you offer private tours or only group tours?",
        answer:
          "Both. Group prices are per person. Private prices are shown for 2 people, and we send you the price for any other group size on WhatsApp.",
      },
      {
        question: "Do you pick us up from our hotel or riad?",
        answer:
          "Yes, we pick you up from your riad or hotel in Marrakech.",
      },
      {
        question: "When is the best time to visit the desert?",
        answer:
          "October to April is the most comfortable period. Summer days are very hot, so we recommend early morning or late afternoon departures. Desert nights are cold in winter: bring a warm jacket.",
      },
      {
        question: "Are your tours suitable for families with children?",
        answer:
          "Yes. A private tour is the easiest choice with children because you set the pace. Tell us their ages and we will suggest the right activities.",
      },
      {
        question: "How far in advance should I book? Can I book last minute?",
        answer:
          "Booking 48 hours ahead gives you the best choice. If you are already in Marrakech and want to leave tomorrow, write to us on WhatsApp and we will tell you if there is still space.",
      },
    ],
    blogTitle: "Morocco Travel Guides & Tips | One Land",
    blogDescription:
      "Practical guides from our local team in Marrakech: Sahara trips, Agafay, day trips, hot air balloons and tips to plan your trip to Morocco.",
    backToTours: "Back to tours",
    highlights: "Highlights",
    duration: "Duration",
    routeEyebrow: "Your journey",
    routeTitle: "The route on the map",
    relatedTours: "You may also like",
    viewAllTours: "View all tours",
    optional: "optional",
    booking: {
      title: "Check availability",
      choosePackage: "Choose your package",
      travellers: "Travellers",
      date: "Date",
      total: "Estimated total",
      totalPrivate: (n) => `Private price for ${n} people: we send it on WhatsApp`,
      onRequest: "Final price confirmed on WhatsApp",
      button: "Book on WhatsApp",
      points: ["Hotel or riad pickup in Marrakech", "We confirm the price before you pay", "Local team based in Marrakech"],
      from: "From",
      perPerson: "per person",
      stickyButton: "Book now",
      message: (d) =>
        `Hello! I'd like to book: ${d.tour}\n${d.pack ? `Package: ${d.pack}\n` : ""}Type: ${d.type}\nDate: ${d.date}\nPeople: ${d.people}${d.price ? `\nPrice on the website: ${d.price}` : ""}\nIs it available?`,
      flexible: "flexible",
    },
    notFound: {
      title: "This page does not exist",
      text: "The address may have changed. All our tours are on the home page.",
      button: "See our tours",
    },
    suggest: "View this page in English",
  },
  fr: {
    metaTitle: "Excursions au départ de Marrakech & Désert | One Land",
    metaDescription:
      "Excursions depuis Marrakech dès 20 € : désert d'Agafay, Ouzoud, Ourika, Essaouira, montgolfière et Sahara. Prise en charge à l'hôtel, réservation WhatsApp.",
    aboutHeading: "Pourquoi réserver vos excursions à Marrakech avec nous",
    aboutText:
      "Désert, vallées de l'Atlas et visites de la ville avec des guides locaux, en petit groupe ou en privé.",
    toursHeading: "Excursions depuis Marrakech, désert et circuits privés",
    toursText: "Excursions à la journée avec prise en charge à l'hôtel, nuits dans le désert et circuits au Maroc, à prix clairs.",
    contactHeading: "Réservez votre excursion à Marrakech",
    contactText: "Donnez-nous votre date et le nombre de personnes. Nous confirmons la disponibilité et le prix final sur WhatsApp.",
    faqEyebrow: "Questions fréquentes",
    faqHeading: "Vos questions sur nos excursions à Marrakech",
    faqText: "Ce que les voyageurs nous demandent le plus avant de réserver.",
    faqHelp: "Vous ne trouvez pas votre réponse ? Notre équipe à Marrakech est là pour vous aider.",
    faqButton: "Nous contacter",
    faq: [
      {
        question: "Quelles excursions dans le désert proposez-vous depuis Marrakech ?",
        answer:
          "Agafay, le désert de pierre tout proche de Marrakech, se visite en demi-journée ou en journée avec chameau, quad, piscine ou dîner-spectacle. Pour les grandes dunes du Sahara, nous proposons des circuits de 3 jours / 2 nuits à Merzouga et Chegaga.",
      },
      {
        question: "Proposez-vous des excursions privées ou seulement en groupe ?",
        answer:
          "Les deux. Les prix en groupe sont par personne. Les prix en privé sont affichés pour 2 personnes, et nous vous envoyons sur WhatsApp le tarif pour un autre nombre de personnes.",
      },
      {
        question: "Venez-vous nous chercher à l'hôtel ou au riad ?",
        answer:
          "Oui, nous venons vous chercher à votre riad ou hôtel à Marrakech.",
      },
      {
        question: "Quelle est la meilleure période pour visiter le désert ?",
        answer:
          "D'octobre à avril, c'est la période la plus agréable. En été, il fait très chaud : nous conseillons un départ tôt le matin ou en fin d'après-midi. En hiver, les nuits dans le désert sont froides : prévoyez une veste chaude.",
      },
      {
        question: "Vos excursions conviennent-elles aux familles avec enfants ?",
        answer:
          "Oui. L'excursion privée est la plus simple avec des enfants, car vous choisissez le rythme. Indiquez-nous leur âge et nous vous conseillerons les bonnes activités.",
      },
      {
        question: "Combien de temps à l'avance faut-il réserver ? Peut-on réserver à la dernière minute ?",
        answer:
          "Réserver 48 heures à l'avance vous laisse le plus de choix. Si vous êtes déjà à Marrakech et souhaitez partir demain, écrivez-nous sur WhatsApp : nous vous dirons s'il reste des places.",
      },
    ],
    blogTitle: "Guides de voyage au Maroc & conseils | One Land",
    blogDescription:
      "Les guides pratiques de notre équipe locale à Marrakech : Sahara, Agafay, excursions à la journée, montgolfière et conseils pour préparer votre voyage au Maroc.",
    backToTours: "Retour aux excursions",
    highlights: "Points forts",
    duration: "Durée",
    routeEyebrow: "Votre voyage",
    routeTitle: "L'itinéraire sur la carte",
    relatedTours: "Vous aimerez aussi",
    viewAllTours: "Voir toutes les excursions",
    optional: "facultatif",
    booking: {
      title: "Vérifier la disponibilité",
      choosePackage: "Choisissez votre formule",
      travellers: "Voyageurs",
      date: "Date",
      total: "Total estimé",
      totalPrivate: (n) => `Prix privé pour ${n} personnes : envoyé sur WhatsApp`,
      onRequest: "Prix final confirmé sur WhatsApp",
      button: "Réserver sur WhatsApp",
      points: ["Prise en charge à l'hôtel ou au riad à Marrakech", "Prix confirmé avant tout paiement", "Équipe locale basée à Marrakech"],
      from: "Dès",
      perPerson: "par personne",
      stickyButton: "Réserver",
      message: (d) =>
        `Bonjour ! Je souhaite réserver : ${d.tour}\n${d.pack ? `Formule : ${d.pack}\n` : ""}Type : ${d.type}\nDate : ${d.date}\nPersonnes : ${d.people}${d.price ? `\nPrix sur le site : ${d.price}` : ""}\nEst-ce disponible ?`,
      flexible: "flexible",
    },
    notFound: {
      title: "Cette page n'existe pas",
      text: "L'adresse a peut-être changé. Toutes nos excursions sont sur la page d'accueil.",
      button: "Voir nos excursions",
    },
    suggest: "Voir cette page en français",
  },
  es: {
    metaTitle: "Excursiones desde Marrakech y Desierto | One Land",
    metaDescription:
      "Excursiones desde Marrakech desde 20 €: desierto de Agafay, Ouzoud, Ourika, Essaouira, globo y Sahara. Recogida en el hotel y reserva por WhatsApp.",
    aboutHeading: "Por qué reservar tus excursiones en Marrakech con nosotros",
    aboutText: "Desierto, valles del Atlas y visitas a la ciudad con guías locales, en grupo pequeño o en privado.",
    toursHeading: "Excursiones desde Marrakech, desierto y tours privados",
    toursText: "Excursiones de un día con recogida en el hotel, noches en el desierto y circuitos por Marruecos, con precios claros.",
    contactHeading: "Reserva tu excursión en Marrakech",
    contactText: "Dinos tu fecha y cuántos sois. Confirmamos la disponibilidad y el precio final por WhatsApp.",
    faqEyebrow: "Preguntas frecuentes",
    faqHeading: "Preguntas sobre nuestras excursiones en Marrakech",
    faqText: "Lo que más nos preguntan los viajeros antes de reservar.",
    faqHelp: "¿No encuentras tu respuesta? Nuestro equipo en Marrakech te ayuda.",
    faqButton: "Contactar",
    faq: [
      {
        question: "¿Qué excursiones al desierto ofrecéis desde Marrakech?",
        answer:
          "Agafay, el desierto de piedra cercano a Marrakech, se visita en medio día o un día con camello, quad, piscina o cena con espectáculo. Para las grandes dunas del Sahara tenemos viajes de 3 días / 2 noches a Merzouga y Chegaga.",
      },
      {
        question: "¿Hacéis tours privados o solo en grupo?",
        answer:
          "Los dos. Los precios en grupo son por persona. Los precios privados se muestran para 2 personas y te enviamos por WhatsApp el precio para otro número de personas.",
      },
      {
        question: "¿Nos recogéis en el hotel o riad?",
        answer:
          "Sí, te recogemos en tu riad u hotel en Marrakech.",
      },
      {
        question: "¿Cuál es la mejor época para visitar el desierto?",
        answer:
          "De octubre a abril es la época más agradable. En verano hace mucho calor, por eso recomendamos salir temprano o al final de la tarde. En invierno las noches en el desierto son frías: trae una chaqueta de abrigo.",
      },
      {
        question: "¿Son adecuadas para familias con niños?",
        answer:
          "Sí. Con niños lo más cómodo es una excursión privada, porque tú marcas el ritmo. Dinos sus edades y te aconsejamos las actividades adecuadas.",
      },
      {
        question: "¿Con cuánta antelación debo reservar? ¿Puedo reservar a última hora?",
        answer:
          "Con 48 horas de antelación tienes más opciones. Si ya estás en Marrakech y quieres salir mañana, escríbenos por WhatsApp y te diremos si quedan plazas.",
      },
    ],
    blogTitle: "Guías de viaje de Marruecos y consejos | One Land",
    blogDescription:
      "Guías prácticas de nuestro equipo local en Marrakech: Sahara, Agafay, excursiones de un día, globo y consejos para preparar tu viaje a Marruecos.",
    backToTours: "Volver a las excursiones",
    highlights: "Lo más destacado",
    duration: "Duración",
    routeEyebrow: "Tu viaje",
    routeTitle: "La ruta en el mapa",
    relatedTours: "También te puede gustar",
    viewAllTours: "Ver todas las excursiones",
    optional: "opcional",
    booking: {
      title: "Consultar disponibilidad",
      choosePackage: "Elige tu paquete",
      travellers: "Viajeros",
      date: "Fecha",
      total: "Total estimado",
      totalPrivate: (n) => `Precio privado para ${n} personas: te lo enviamos por WhatsApp`,
      onRequest: "Precio final confirmado por WhatsApp",
      button: "Reservar por WhatsApp",
      points: ["Recogida en hotel o riad en Marrakech", "Confirmamos el precio antes de que pagues", "Equipo local en Marrakech"],
      from: "Desde",
      perPerson: "por persona",
      stickyButton: "Reservar",
      message: (d) =>
        `¡Hola! Quiero reservar: ${d.tour}\n${d.pack ? `Paquete: ${d.pack}\n` : ""}Tipo: ${d.type}\nFecha: ${d.date}\nPersonas: ${d.people}${d.price ? `\nPrecio en la web: ${d.price}` : ""}\n¿Hay disponibilidad?`,
      flexible: "flexible",
    },
    notFound: {
      title: "Esta página no existe",
      text: "Puede que la dirección haya cambiado. Todas nuestras excursiones están en la página de inicio.",
      button: "Ver excursiones",
    },
    suggest: "Ver esta página en español",
  },
  it: {
    metaTitle: "Escursioni da Marrakech e Deserto | One Land",
    metaDescription:
      "Escursioni da Marrakech da 20 €: deserto di Agafay, Ouzoud, Ourika, Essaouira, mongolfiera e Sahara. Pick-up in hotel e prenotazione su WhatsApp.",
    aboutHeading: "Perché prenotare le escursioni a Marrakech con noi",
    aboutText: "Deserto, valli dell'Atlante e visite in città con guide locali, in piccolo gruppo o in privato.",
    toursHeading: "Escursioni da Marrakech, deserto e tour privati",
    toursText: "Escursioni di un giorno con pick-up in hotel, notti nel deserto e tour del Marocco, con prezzi chiari.",
    contactHeading: "Prenota la tua escursione a Marrakech",
    contactText: "Dicci la data e quanti siete. Confermiamo disponibilità e prezzo finale su WhatsApp.",
    faqEyebrow: "Domande frequenti",
    faqHeading: "Domande sulle nostre escursioni a Marrakech",
    faqText: "Quello che i viaggiatori ci chiedono più spesso prima di prenotare.",
    faqHelp: "Non trovi la risposta? Il nostro team a Marrakech ti aiuta.",
    faqButton: "Contattaci",
    faq: [
      {
        question: "Quali escursioni nel deserto offrite da Marrakech?",
        answer:
          "Agafay, il deserto di pietra vicino a Marrakech, si visita in mezza giornata o in giornata con cammello, quad, piscina o cena con spettacolo. Per le grandi dune del Sahara proponiamo viaggi di 3 giorni / 2 notti a Merzouga e Chegaga.",
      },
      {
        question: "Offrite tour privati o solo di gruppo?",
        answer:
          "Entrambi. I prezzi di gruppo sono a persona. I prezzi privati sono indicati per 2 persone e ti inviamo su WhatsApp il prezzo per un numero diverso di persone.",
      },
      {
        question: "Venite a prenderci in hotel o nel riad?",
        answer:
          "Sì, ti veniamo a prendere nel tuo riad o hotel a Marrakech.",
      },
      {
        question: "Qual è il periodo migliore per visitare il deserto?",
        answer:
          "Da ottobre ad aprile è il periodo più piacevole. In estate fa molto caldo, quindi consigliamo di partire presto al mattino o nel tardo pomeriggio. In inverno le notti nel deserto sono fredde: porta una giacca calda.",
      },
      {
        question: "Le escursioni sono adatte alle famiglie con bambini?",
        answer:
          "Sì. Con i bambini il tour privato è la scelta più comoda, perché decidi tu il ritmo. Dicci la loro età e ti consiglieremo le attività giuste.",
      },
      {
        question: "Con quanto anticipo devo prenotare? Posso prenotare all'ultimo minuto?",
        answer:
          "Con 48 ore di anticipo hai più scelta. Se sei già a Marrakech e vuoi partire domani, scrivici su WhatsApp e ti diremo se ci sono ancora posti.",
      },
    ],
    blogTitle: "Guide di viaggio in Marocco e consigli | One Land",
    blogDescription:
      "Guide pratiche del nostro team locale a Marrakech: Sahara, Agafay, escursioni di un giorno, mongolfiera e consigli per organizzare il viaggio in Marocco.",
    backToTours: "Torna alle escursioni",
    highlights: "In evidenza",
    duration: "Durata",
    routeEyebrow: "Il tuo viaggio",
    routeTitle: "Il percorso sulla mappa",
    relatedTours: "Potrebbe piacerti anche",
    viewAllTours: "Vedi tutte le escursioni",
    optional: "facoltativo",
    booking: {
      title: "Verifica disponibilità",
      choosePackage: "Scegli il pacchetto",
      travellers: "Viaggiatori",
      date: "Data",
      total: "Totale stimato",
      totalPrivate: (n) => `Prezzo privato per ${n} persone: te lo inviamo su WhatsApp`,
      onRequest: "Prezzo finale confermato su WhatsApp",
      button: "Prenota su WhatsApp",
      points: ["Pick-up in hotel o riad a Marrakech", "Confermiamo il prezzo prima del pagamento", "Team locale a Marrakech"],
      from: "Da",
      perPerson: "a persona",
      stickyButton: "Prenota",
      message: (d) =>
        `Ciao! Vorrei prenotare: ${d.tour}\n${d.pack ? `Pacchetto: ${d.pack}\n` : ""}Tipo: ${d.type}\nData: ${d.date}\nPersone: ${d.people}${d.price ? `\nPrezzo sul sito: ${d.price}` : ""}\nÈ disponibile?`,
      flexible: "flessibile",
    },
    notFound: {
      title: "Questa pagina non esiste",
      text: "L'indirizzo potrebbe essere cambiato. Tutte le nostre escursioni sono nella home.",
      button: "Vedi le escursioni",
    },
    suggest: "Vedi questa pagina in italiano",
  },
  ar: {
    metaTitle: "رحلات من مراكش وجولات الصحراء | One Land",
    metaDescription:
      "رحلات يومية من مراكش ابتداءً من 20 €: صحراء أغافي، شلالات أوزود، أوريكا، الصويرة، المنطاد وجولات الصحراء. نقل من الفندق وحجز سهل عبر واتساب.",
    aboutHeading: "لماذا تحجز رحلاتك من مراكش معنا",
    aboutText: "مغامرات في الصحراء ووديان الأطلس وزيارات للمدينة مع مرشدين محليين، ضمن مجموعة صغيرة أو بشكل خاص.",
    toursHeading: "رحلات يومية من مراكش وجولات الصحراء والجولات الخاصة",
    toursText: "رحلات يومية مع النقل من الفندق، وليالٍ في الصحراء، وجولات في المغرب بأسعار واضحة.",
    contactHeading: "احجز رحلتك من مراكش",
    contactText: "أخبرنا بالتاريخ وعدد الأشخاص، ونؤكد لك التوفر والسعر النهائي عبر واتساب.",
    faqEyebrow: "الأسئلة الشائعة",
    faqHeading: "أسئلة حول رحلاتنا من مراكش",
    faqText: "أكثر ما يسألنا عنه المسافرون قبل الحجز.",
    faqHelp: "لم تجد إجابتك؟ فريقنا في مراكش هنا لمساعدتك.",
    faqButton: "تواصل معنا",
    faq: [
      {
        question: "ما هي رحلات الصحراء التي تقدمونها من مراكش؟",
        answer:
          "أغافي هي الصحراء الصخرية القريبة من مراكش، وتُزار في نصف يوم أو يوم كامل مع ركوب الجمال أو الكواد أو المسبح أو العشاء والعرض. أما كثبان الصحراء الكبرى فنقدم لها رحلات من 3 أيام / ليلتين إلى مرزوكة وشكاكة.",
      },
      {
        question: "هل تقدمون جولات خاصة أم جماعية فقط؟",
        answer:
          "نقدم الاثنين. أسعار المجموعة للشخص الواحد، والأسعار الخاصة معروضة لشخصين، ونرسل لك السعر لأي عدد آخر عبر واتساب.",
      },
      {
        question: "هل تأخذوننا من الفندق أو الرياض؟",
        answer:
          "نعم، نأخذكم من الرياض أو الفندق في مراكش.",
      },
      {
        question: "ما هو أفضل وقت لزيارة الصحراء؟",
        answer:
          "من أكتوبر إلى أبريل هي الفترة الأكثر راحة. في الصيف يكون الجو حارًا جدًا، لذلك ننصح بالانطلاق باكرًا أو في آخر النهار. وليالي الصحراء باردة في الشتاء، فأحضروا سترة دافئة.",
      },
      {
        question: "هل رحلاتكم مناسبة للعائلات مع الأطفال؟",
        answer:
          "نعم. الجولة الخاصة هي الأسهل مع الأطفال لأنكم تختارون الإيقاع. أخبرونا بأعمارهم وسنقترح عليكم الأنشطة المناسبة.",
      },
      {
        question: "كم من الوقت مسبقًا يجب أن أحجز؟ وهل يمكن الحجز في آخر لحظة؟",
        answer:
          "الحجز قبل 48 ساعة يمنحكم خيارات أكثر. وإذا كنتم في مراكش وتريدون الانطلاق غدًا، راسلونا عبر واتساب وسنخبركم إن كانت هناك أماكن.",
      },
    ],
    blogTitle: "دليل السفر إلى المغرب ونصائح | One Land",
    blogDescription:
      "أدلة عملية من فريقنا المحلي في مراكش: رحلات الصحراء، أغافي، الرحلات اليومية، المنطاد ونصائح للتخطيط لرحلتك إلى المغرب.",
    backToTours: "العودة إلى الرحلات",
    highlights: "أبرز المميزات",
    duration: "المدة",
    routeEyebrow: "رحلتك",
    routeTitle: "المسار على الخريطة",
    relatedTours: "قد يعجبك أيضًا",
    viewAllTours: "عرض جميع الرحلات",
    optional: "اختياري",
    booking: {
      title: "تحقق من التوفر",
      choosePackage: "اختر الباقة",
      travellers: "عدد الأشخاص",
      date: "التاريخ",
      total: "المجموع التقديري",
      totalPrivate: (n) => `السعر الخاص لعدد ${n} أشخاص: نرسله لك عبر واتساب`,
      onRequest: "نؤكد السعر النهائي عبر واتساب",
      button: "احجز عبر واتساب",
      points: ["النقل من الفندق أو الرياض في مراكش", "نؤكد السعر قبل الدفع", "فريق محلي في مراكش"],
      from: "ابتداءً من",
      perPerson: "للشخص",
      stickyButton: "احجز الآن",
      message: (d) =>
        `مرحبًا! أريد حجز: ${d.tour}\n${d.pack ? `الباقة: ${d.pack}\n` : ""}النوع: ${d.type}\nالتاريخ: ${d.date}\nعدد الأشخاص: ${d.people}${d.price ? `\nالسعر في الموقع: ${d.price}` : ""}\nهل هو متوفر؟`,
      flexible: "مرن",
    },
    notFound: {
      title: "هذه الصفحة غير موجودة",
      text: "ربما تغير العنوان. جميع رحلاتنا موجودة في الصفحة الرئيسية.",
      button: "شاهد رحلاتنا",
    },
    suggest: "عرض هذه الصفحة بالعربية",
  },
};

/** Tours suggested at the end of each tour page (internal links also help Google find every page). */
export const RELATED_TOURS: Record<string, string[]> = {
  "agafay-desert": ["desert-merzouga", "hot-air-balloon", "palmeraie"],
  palmeraie: ["agafay-desert", "hot-air-balloon", "chez-ali"],
  "hot-air-balloon": ["agafay-desert", "palmeraie", "ourika-valley"],
  "ouzoud-waterfalls": ["ourika-valley", "imlil", "essaouira"],
  "ourika-valley": ["imlil", "ouzoud-waterfalls", "agafay-desert"],
  essaouira: ["ouzoud-waterfalls", "ouarzazate-ait-ben-haddou", "ourika-valley"],
  "ouarzazate-ait-ben-haddou": ["desert-merzouga", "desert-chegaga", "essaouira"],
  imlil: ["ourika-valley", "ouzoud-waterfalls", "agafay-desert"],
  "cooking-class": ["private-local-guide-marrakech", "chez-ali", "ourika-valley"],
  "chez-ali": ["agafay-desert", "cooking-class", "palmeraie"],
  "desert-chegaga": ["desert-merzouga", "fes-desert-marrakech-10-nights", "ouarzazate-ait-ben-haddou"],
  "desert-merzouga": ["desert-chegaga", "casablanca-morocco-journey", "ouarzazate-ait-ben-haddou"],
  "ultimate-11-day-moroccan-discovery": ["fes-desert-marrakech-10-nights", "casablanca-morocco-journey", "desert-merzouga"],
  "fes-desert-marrakech-10-nights": ["casablanca-morocco-journey", "ultimate-11-day-moroccan-discovery", "desert-merzouga"],
  "casablanca-morocco-journey": ["fes-desert-marrakech-10-nights", "ultimate-11-day-moroccan-discovery", "desert-merzouga"],
  "private-local-guide-marrakech": ["cooking-class", "chez-ali", "agafay-desert"],
};

/** Search titles of the tour pages in the other languages (English ones are in seo.ts). */
export const LOCAL_SEO_TITLES: Record<Exclude<LanguageCode, "en">, Record<string, string>> = {
  fr: {
    "agafay-desert": "Désert d'Agafay depuis Marrakech : quad, chameau, dîner",
    palmeraie: "Palmeraie de Marrakech : quad, chameau et buggy",
    "hot-air-balloon": "Montgolfière à Marrakech : vol au lever du soleil",
    "ouzoud-waterfalls": "Excursion Cascades d'Ouzoud depuis Marrakech",
    "ourika-valley": "Excursion Vallée de l'Ourika depuis Marrakech",
    essaouira: "Excursion Essaouira depuis Marrakech",
    "ouarzazate-ait-ben-haddou": "Excursion Ouarzazate & Aït Ben Haddou depuis Marrakech",
    imlil: "Excursion Imlil depuis Marrakech : Atlas et Toubkal",
    "cooking-class": "Cours de cuisine marocaine à Marrakech",
    "chez-ali": "Chez Ali Marrakech : dîner spectacle et fantasia",
    "desert-chegaga": "Désert de Chegaga 3 jours depuis Marrakech",
    "desert-merzouga": "Désert de Merzouga 3 jours depuis Marrakech",
    "private-local-guide-marrakech": "Guide privé à Marrakech : demi-journée ou journée",
    "ultimate-11-day-moroccan-discovery": "Circuit Maroc 11 jours : de Tanger à Marrakech",
    "casablanca-morocco-journey": "Circuit Maroc 10 jours au départ de Casablanca",
    "fes-desert-marrakech-10-nights": "Circuit Maroc 10 nuits : Fès, Sahara et Marrakech",
  },
  es: {
    "agafay-desert": "Desierto de Agafay desde Marrakech: quad, camello y cena",
    palmeraie: "Palmeral de Marrakech: quad, camello y buggy",
    "hot-air-balloon": "Globo en Marrakech: vuelo al amanecer",
    "ouzoud-waterfalls": "Excursión a las Cascadas de Ouzoud desde Marrakech",
    "ourika-valley": "Excursión al Valle de Ourika desde Marrakech",
    essaouira: "Excursión a Essaouira desde Marrakech",
    "ouarzazate-ait-ben-haddou": "Excursión a Ouarzazate y Ait Ben Haddou",
    imlil: "Excursión a Imlil desde Marrakech: Atlas y Toubkal",
    "cooking-class": "Clase de cocina marroquí en Marrakech",
    "chez-ali": "Chez Ali Marrakech: cena espectáculo y fantasía",
    "desert-chegaga": "Desierto de Chegaga 3 días desde Marrakech",
    "desert-merzouga": "Desierto de Merzouga 3 días desde Marrakech",
    "private-local-guide-marrakech": "Guía local privado en Marrakech: medio día o día",
    "ultimate-11-day-moroccan-discovery": "Viaje a Marruecos 11 días: de Tánger a Marrakech",
    "casablanca-morocco-journey": "Viaje a Marruecos 10 días desde Casablanca",
    "fes-desert-marrakech-10-nights": "Viaje a Marruecos 10 noches: Fez, Sahara y Marrakech",
  },
  it: {
    "agafay-desert": "Deserto di Agafay da Marrakech: quad, cammello e cena",
    palmeraie: "Palmeto di Marrakech: quad, cammello e buggy",
    "hot-air-balloon": "Mongolfiera a Marrakech: volo all'alba",
    "ouzoud-waterfalls": "Escursione alle Cascate di Ouzoud da Marrakech",
    "ourika-valley": "Escursione Valle dell'Ourika da Marrakech",
    essaouira: "Escursione a Essaouira da Marrakech",
    "ouarzazate-ait-ben-haddou": "Escursione Ouarzazate e Ait Ben Haddou da Marrakech",
    imlil: "Escursione a Imlil da Marrakech: Atlante e Toubkal",
    "cooking-class": "Corso di cucina marocchina a Marrakech",
    "chez-ali": "Chez Ali Marrakech: cena spettacolo e fantasia",
    "desert-chegaga": "Deserto di Chegaga 3 giorni da Marrakech",
    "desert-merzouga": "Deserto di Merzouga 3 giorni da Marrakech",
    "private-local-guide-marrakech": "Guida privata a Marrakech: tour su misura",
    "ultimate-11-day-moroccan-discovery": "Tour Marocco 11 giorni: da Tangeri a Marrakech",
    "casablanca-morocco-journey": "Tour Marocco 10 giorni da Casablanca",
    "fes-desert-marrakech-10-nights": "Tour Marocco 10 notti: Fes, Sahara e Marrakech",
  },
  ar: {
    "agafay-desert": "صحراء أغافي من مراكش: كواد وجمال وعشاء",
    palmeraie: "واحة النخيل مراكش: كواد وجمال وباغي",
    "hot-air-balloon": "المنطاد في مراكش: رحلة عند شروق الشمس",
    "ouzoud-waterfalls": "رحلة شلالات أوزود من مراكش",
    "ourika-valley": "رحلة وادي أوريكا من مراكش",
    essaouira: "رحلة الصويرة من مراكش",
    "ouarzazate-ait-ben-haddou": "رحلة ورزازات وآيت بن حدو من مراكش",
    imlil: "رحلة إمليل من مراكش: الأطلس وتوبقال",
    "cooking-class": "دروس الطبخ المغربي في مراكش",
    "chez-ali": "Chez Ali مراكش: عشاء وعرض فانتازيا",
    "desert-chegaga": "صحراء شكاكة 3 أيام من مراكش",
    "desert-merzouga": "صحراء مرزوكة 3 أيام من مراكش",
    "private-local-guide-marrakech": "مرشد خاص في مراكش: جولة حسب الطلب",
    "ultimate-11-day-moroccan-discovery": "جولة المغرب 11 يومًا: من طنجة إلى مراكش",
    "casablanca-morocco-journey": "جولة المغرب 10 أيام من الدار البيضاء",
    "fes-desert-marrakech-10-nights": "جولة المغرب 10 ليالٍ: فاس والصحراء ومراكش",
  },
};
