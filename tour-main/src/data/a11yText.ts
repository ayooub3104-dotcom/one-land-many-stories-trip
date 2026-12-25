import type { LanguageCode } from "../lang";

/** Labels read by screen readers for buttons that only show an icon. */
export const a11yText: Record<LanguageCode, { menu: string; previousImage: string; nextImage: string; goToImage: string }> = {
  en: { menu: "Menu", previousImage: "Previous photo", nextImage: "Next photo", goToImage: "Photo" },
  fr: { menu: "Menu", previousImage: "Photo précédente", nextImage: "Photo suivante", goToImage: "Photo" },
  es: { menu: "Menú", previousImage: "Foto anterior", nextImage: "Foto siguiente", goToImage: "Foto" },
  it: { menu: "Menu", previousImage: "Foto precedente", nextImage: "Foto successiva", goToImage: "Foto" },
  ar: { menu: "القائمة", previousImage: "الصورة السابقة", nextImage: "الصورة التالية", goToImage: "الصورة" },
};
