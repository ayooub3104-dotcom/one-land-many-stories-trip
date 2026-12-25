import type { LanguageCode } from "../lang";

/** Packages, cheapest first. Used by the booking cards, the hammam page and llms.txt. */
export const HAMMAM_PACKAGES = [
  { id: "essential", mad: 200, eur: 20 },
  { id: "rejuvenating", mad: 330, eur: 33 },
  { id: "vip", mad: 550, eur: 55 },
] as const;

/** What each photo (hammam-1.webp to hammam-10.webp) shows. */
export const hammamPhotos: Record<LanguageCode, string[]> = {
  en: ["Relaxation room of a hammam in Marrakech, with brick vaults and lanterns", "Massage table with rose petals", "Hairdressing corner with carved wooden mirrors", "Clean towels ready under a brick arch", "Hot room with a mosaic column and warm stone", "Entrance corridor with wrought iron and vaults", "Stone staircase in the traditional building", "Candle and rose petals on a brass tray", "Moroccan lantern lit in the hammam", "Steam room with zellige tiles and candles"],
  fr: ["Salle de repos d'un hammam à Marrakech, avec voûtes en brique et lanternes", "Table de massage avec pétales de rose", "Coin coiffure avec miroirs en bois sculpté", "Serviettes propres sous une arche en brique", "Salle chaude avec colonne en mosaïque et pierre chauffée", "Couloir d'entrée avec fer forgé et voûtes", "Escalier en pierre du bâtiment traditionnel", "Bougie et pétales de rose sur un plateau en laiton", "Lanterne marocaine allumée dans le hammam", "Salle de vapeur en zellige avec bougies"],
  es: ["Sala de descanso de un hammam en Marrakech, con bóvedas de ladrillo y faroles", "Camilla de masaje con pétalos de rosa", "Rincón de peluquería con espejos de madera tallada", "Toallas limpias bajo un arco de ladrillo", "Sala caliente con columna de mosaico y piedra templada", "Pasillo de entrada con hierro forjado y bóvedas", "Escalera de piedra del edificio tradicional", "Vela y pétalos de rosa en una bandeja de latón", "Farol marroquí encendido en el hammam", "Sala de vapor con azulejos zellige y velas"],
  it: ["Sala relax di un hammam a Marrakech, con volte in mattoni e lanterne", "Lettino da massaggio con petali di rosa", "Angolo parrucchiere con specchi in legno intagliato", "Asciugamani puliti sotto un arco in mattoni", "Sala calda con colonna in mosaico e pietra riscaldata", "Corridoio d'ingresso con ferro battuto e volte", "Scala in pietra dell'edificio tradizionale", "Candela e petali di rosa su un vassoio in ottone", "Lanterna marocchina accesa nell'hammam", "Sala del vapore con piastrelle zellige e candele"],
  ar: ["قاعة الاسترخاء في حمّام بمراكش مع أقواس من الآجر وفوانيس", "سرير تدليك مع بتلات الورد", "ركن الحلاقة مع مرايا من الخشب المنقوش", "مناشف نظيفة تحت قوس من الآجر", "القاعة الساخنة مع عمود من الفسيفساء", "ممر المدخل مع الحديد المطروق والأقواس", "درج حجري في المبنى التقليدي", "شمعة وبتلات ورد على صينية نحاسية", "فانوس مغربي مضاء في الحمّام", "قاعة البخار بالزليج والشموع"],
};
