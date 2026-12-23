// Short FAQ shown on every day-tour page, built only from the tour's own data
// (price, duration, pickup, inclusions) so it can never say something the page doesn't.
// It gives Google and AI assistants clear, quotable answers about each tour.
import { contactInfo, type LanguageCode, type Tour } from "./tours";
import { guideUi, tourGuides } from "./tourGuides";

export type FaqItem = { question: string; answer: string };

type PriceInfo = {
  group: string;
  private: string;
  groupLabel: string;
  privateLabel: string;
  perPerson: string;
  forTwo: string;
  /** true for tours where the two prices are not group/private (e.g. half day / full day) */
  customLabels: boolean;
};

const ui: Record<
  LanguageCode,
  {
    heading: string;
    cost: (name: string) => string;
    time: string;
    included: string;
    packages: (n: number) => string;
    book: string;
    bookAnswer: (phone: string) => string;
    durationLabel: string;
    pickupLabel: string;
  }
> = {
  en: {
    heading: "Frequently asked questions",
    cost: (name) => `How much does the ${name} tour cost?`,
    time: "How long does it last and when is pickup?",
    included: "What is included?",
    packages: (n) => `You can choose between ${n} packages, listed with their prices on this page.`,
    book: "How do I book?",
    bookAnswer: (phone) =>
      `Send us a message on WhatsApp (${phone}) with your date and number of people. Our local team in Marrakech confirms availability and the final price before you pay.`,
    durationLabel: "Duration",
    pickupLabel: "Pickup",
  },
  fr: {
    heading: "Questions fréquentes",
    cost: (name) => `Combien coûte l'excursion ${name} ?`,
    time: "Combien de temps dure-t-elle et à quelle heure est la prise en charge ?",
    included: "Qu'est-ce qui est inclus ?",
    packages: (n) => `Vous pouvez choisir entre ${n} formules, avec leurs prix sur cette page.`,
    book: "Comment réserver ?",
    bookAnswer: (phone) =>
      `Envoyez-nous un message sur WhatsApp (${phone}) avec votre date et le nombre de personnes. Notre équipe locale à Marrakech confirme la disponibilité et le prix final avant tout paiement.`,
    durationLabel: "Durée",
    pickupLabel: "Prise en charge",
  },
  es: {
    heading: "Preguntas frecuentes",
    cost: (name) => `¿Cuánto cuesta la excursión ${name}?`,
    time: "¿Cuánto dura y a qué hora es la recogida?",
    included: "¿Qué incluye?",
    packages: (n) => `Puedes elegir entre ${n} paquetes, con sus precios en esta página.`,
    book: "¿Cómo reservo?",
    bookAnswer: (phone) =>
      `Envíanos un mensaje por WhatsApp (${phone}) con tu fecha y el número de personas. Nuestro equipo local en Marrakech confirma la disponibilidad y el precio final antes del pago.`,
    durationLabel: "Duración",
    pickupLabel: "Recogida",
  },
  it: {
    heading: "Domande frequenti",
    cost: (name) => `Quanto costa l'escursione ${name}?`,
    time: "Quanto dura e a che ora è il pick-up?",
    included: "Cosa è incluso?",
    packages: (n) => `Puoi scegliere tra ${n} pacchetti, con i prezzi indicati in questa pagina.`,
    book: "Come prenoto?",
    bookAnswer: (phone) =>
      `Scrivici su WhatsApp (${phone}) con la data e il numero di persone. Il nostro team locale a Marrakech conferma disponibilità e prezzo finale prima del pagamento.`,
    durationLabel: "Durata",
    pickupLabel: "Pick-up",
  },
  ar: {
    heading: "الأسئلة الشائعة",
    cost: (name) => `كم تكلفة رحلة ${name}؟`,
    time: "كم تستغرق الرحلة ومتى موعد الانطلاق؟",
    included: "ماذا تشمل الرحلة؟",
    packages: (n) => `يمكنك الاختيار بين ${n} باقات، وأسعارها موضحة في هذه الصفحة.`,
    book: "كيف أحجز؟",
    bookAnswer: (phone) =>
      `أرسل لنا رسالة عبر واتساب (${phone}) مع التاريخ وعدد الأشخاص. يؤكد فريقنا المحلي في مراكش التوفر والسعر النهائي قبل الدفع.`,
    durationLabel: "المدة",
    pickupLabel: "موعد الانطلاق",
  },
};

export function tourFaqHeading(language: LanguageCode) {
  return (ui[language] ?? ui.en).heading;
}

export function buildTourFaq(tour: Tour, language: LanguageCode, price: PriceInfo): FaqItem[] {
  const l = ui[language] ?? ui.en;
  const groupPart = price.customLabels
    ? `${price.groupLabel}: ${price.group}`
    : `${price.groupLabel}: ${price.group} (${price.perPerson.toLowerCase()})`;
  const privatePart = price.customLabels
    ? `${price.privateLabel}: ${price.private}`
    : `${price.privateLabel}: ${price.private} (${price.forTwo.toLowerCase()})`;

  const included = tour.options?.length
    ? `${tour.inclusions}. ${l.packages(tour.options.length)}`
    : `${tour.inclusions}.`;

  // "How far is it?" only for the tours whose distance we have checked.
  const guide = (tourGuides[language] ?? tourGuides.en)[tour.id];
  const g = guideUi[language] ?? guideUi.en;
  const distance = guide?.distance && guide.drive
    ? [{ question: g.howFar(tour.name), answer: `${g.distance}: ${guide.distance}. ${guide.multiDay ? g.driveTotal : g.drive}: ${guide.drive}.` }]
    : [];

  return [
    ...distance,
    { question: l.cost(tour.name), answer: `${groupPart}. ${privatePart}.` },
    { question: l.time, answer: `${l.durationLabel}: ${tour.duration}. ${l.pickupLabel}: ${tour.pickUpTime}.` },
    { question: l.included, answer: included },
    { question: l.book, answer: l.bookAnswer(contactInfo.phone) },
  ];
}
