import { SITE_URL, type LanguageCode } from "./lang";
import { LOCAL_SEO_TITLES } from "./data/siteText";

/** Turns "/images/x.webp" into a full URL (needed for og:image and structured data). */
export const toAbsoluteUrl = (url: string) => (url.startsWith("http") ? url : `${SITE_URL}${url}`);

const stripEmoji = (text: string) =>
  text.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").replace(/\s+/g, " ").trim();

/**
 * Search-friendly titles per tour, built around what people type into Google
 * (e.g. "agafay desert tours", "local guide marrakech", "ouzoud day trip").
 * The page heading (H1) keeps the normal tour name.
 */
const SEO_TITLES: Record<string, string> = {
  "agafay-desert": "Agafay Desert Tours from Marrakech: Camel, Quad & Dinner",
  palmeraie: "Palmeraie Marrakech: Quad, Camel Ride & Buggy Tours",
  "hot-air-balloon": "Hot Air Balloon Marrakech: Sunrise Flight & Breakfast",
  "ouzoud-waterfalls": "Ouzoud Waterfalls Day Trip from Marrakech",
  "ourika-valley": "Ourika Valley Day Trip from Marrakech",
  essaouira: "Essaouira Day Trip from Marrakech",
  "ouarzazate-ait-ben-haddou": "Ait Ben Haddou & Ouarzazate Day Trip from Marrakech",
  imlil: "Imlil Day Trip from Marrakech: Atlas Mountains & Toubkal",
  "cooking-class": "Moroccan Cooking Class in Marrakech with a Local Family",
  "chez-ali": "Chez Ali Marrakech: Dinner Show & Fantasia",
  "desert-chegaga": "3-Day Chegaga Desert Tour: Draa Valley & M'hamid",
  "desert-merzouga": "3-Day Merzouga Desert Tour: Dades, Todra & Erg Chebbi",
  "private-local-guide-marrakech": "Private Tour Guide in Marrakech: Half or Full Day",
  "ultimate-11-day-moroccan-discovery": "11-Day Morocco Tour from Tangier to Marrakech",
  "casablanca-morocco-journey": "10-Day Morocco Tour from Casablanca: Sahara & Fes",
  "fes-desert-marrakech-10-nights": "10-Night Morocco Tour: Fes, Sahara Desert & Marrakech",
};

/** The words people type into Google for this tour, without the brand. */
export function searchName(tourId: string, language: LanguageCode = "en"): string | undefined {
  return (language === "en" ? SEO_TITLES : LOCAL_SEO_TITLES[language])[tourId];
}

/** Page title that stays under ~60 characters so Google does not cut it. */
export function seoTitle(name: string, tourId?: string, language: LanguageCode = "en") {
  return fitTitle((tourId && searchName(tourId, language)) || name);
}

/** Adds the brand when there is room for it. */
export function fitTitle(title: string) {
  let clean = stripEmoji(title);
  // Too long for Google: keep the part before the colon, which holds the main words.
  if (clean.length > 60 && clean.indexOf(":") > 20) clean = clean.slice(0, clean.indexOf(":")).trim();
  for (const suffix of [" | One Land, Many Stories", " | One Land"]) {
    if (clean.length + suffix.length <= 60) return clean + suffix;
  }
  return clean;
}

/** Meta description between ~110 and 160 characters, cut on a word boundary. */
export function seoDescription(short: string | undefined, long: string) {
  const base = stripEmoji(short && short.length >= 110 ? short : long || short || "");
  if (base.length <= 160) return base;
  const cut = base.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
