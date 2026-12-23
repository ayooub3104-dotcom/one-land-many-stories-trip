// One URL per language: English at "/", the others under "/fr", "/es", "/it" and "/ar".
// Google only indexes a translation when it has its own address.
export const SITE_URL = "https://one-land-many-stories-trip.com";

/** Public profiles of the business (used in structured data and in the footer). */
export const PROFILES = {
  googleMaps: "https://www.google.com/maps?cid=6620262654000650965",
  tripadvisor:
    "https://www.tripadvisor.com/Attraction_Review-g293734-d34666724-Reviews-One_Land_Many_Stories_trip-Marrakech_Marrakech_Safi.html",
};

export type LanguageCode = "fr" | "ar" | "en" | "es" | "it";

export const LANGUAGES: LanguageCode[] = ["en", "fr", "es", "it", "ar"];
export const PREFIXED_LANGUAGES = LANGUAGES.filter((code) => code !== "en");

/** Language of an address: "/fr/tours/x" -> "fr", "/tours/x" -> "en". */
export function languageFromPath(pathname: string): LanguageCode {
  const first = pathname.split("/")[1];
  return (PREFIXED_LANGUAGES as string[]).includes(first) ? (first as LanguageCode) : "en";
}

/** The same address without its language prefix: "/fr/tours/x" -> "/tours/x". */
export function stripLanguage(pathname: string): string {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (languageFromPath(clean) === "en") return clean || "/";
  return clean.slice(3) || "/";
}

/** Internal link in a given language. Accepts "/", "/#tours", "/tours/x"... */
export function localizePath(path: string, language: LanguageCode): string {
  if (language === "en") return path;
  const [, pathname, rest] = path.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  return `/${language}${pathname === "/" ? "" : pathname}${rest}`;
}

/** Full address, as used in canonical, hreflang and structured data. */
export function absoluteUrl(path: string, language: LanguageCode): string {
  const local = localizePath(path, language);
  return `${SITE_URL}${local === "/" ? "/" : local}`;
}
