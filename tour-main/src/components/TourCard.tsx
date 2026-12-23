import { Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getLocalizedCategory, type Tour } from "../data/tours";
import { useLanguage } from "../i18n";
import { siteText } from "../data/siteText";
import ImageCarousel from "./ImageCarousel";

const AGAFAY_IMAGES = [
  "/images/agafay-desert-5.webp",
  "/images/agafay-desert-6.webp",
  "/images/agafay-desert-4.webp",
  "/images/agafay-desert-3.webp",
  "/images/agafay-desert-2.webp",
  "/images/agafay-desert-1.webp",
];

const PALMERAIE_IMAGES = [
  "/images/palmeraie-1.webp",
  "/images/palmeraie-2.webp",
  "/images/palmeraie-3.webp",
  "/images/palmeraie-4.webp",
  "/images/palmeraie-5.webp",
];

const HOT_AIR_BALLOON_IMAGES = [
  "/images/hot-air-balloon-1.webp",
  "/images/hot-air-balloon-2.webp",
  "/images/hot-air-balloon-3.webp",
  "/images/hot-air-balloon-4.webp",
  "/images/hot-air-balloon-5.webp",
];

const OUZOUD_IMAGES = [
  "/images/ouzoud-waterfalls-1.webp",
  "/images/ouzoud-waterfalls-2.webp",
  "/images/ouzoud-waterfalls-3.webp",
  "/images/ouzoud-waterfalls-4.webp",
  "/images/ouzoud-waterfalls-5.webp",
];

const OURIKA_IMAGES = [
  "/images/ourika-valley-1.webp",
  "/images/ourika-valley-2.webp",
  "/images/ourika-valley-3.webp",
  "/images/ourika-valley-4.webp",
  "/images/ourika-valley-5.webp",
];

const ESSAOUIRA_IMAGES = [
  "/images/essaouira-1.webp",
  "/images/essaouira-2.webp",
  "/images/essaouira-3.webp",
  "/images/essaouira-6.webp",
  "/images/essaouira-4.webp",
];

const OUARZAZATE_IMAGES = [
  "/images/ouarzazate-and-ait-ben-haddou-1.webp",
  "/images/ouarzazate-and-ait-ben-haddou-2.webp",
  "/images/ouarzazate-and-ait-ben-haddou-3.webp",
  "/images/ouarzazate-and-ait-ben-haddou-4.webp",
  "/images/ouarzazate-and-ait-ben-haddou-5.webp",
];

const IMLIL_IMAGES = [
  "/images/imlil-atlas-mountains-1.webp",
  "/images/imlil-atlas-mountains-2.webp",
  "/images/imlil-atlas-mountains-3.webp",
  "/images/imlil-atlas-mountains-4.webp",
  "/images/imlil-atlas-mountains-5.webp",
];

const CHEZ_ALI_IMAGES = [
  "/images/chez-ali-dinner-show-1.webp",
  "/images/chez-ali-dinner-show-2.webp",
  "/images/chez-ali-dinner-show-3.webp",
  "/images/chez-ali-dinner-show-4.webp",
  "/images/chez-ali-dinner-show-5.webp",
  "/images/chez-ali-dinner-show-6.webp",
];

const DESERT_CHEGAGA_IMAGES = [
  "/images/desert-chegaga-1.webp",
  "/images/desert-chegaga-2.webp",
  "/images/desert-chegaga-3.webp",
  "/images/desert-chegaga-4.webp",
  "/images/desert-chegaga-5.webp",
];

const DESERT_MERZOUGA_IMAGES = [
  "/images/desert-merzouga-1.webp",
  "/images/desert-merzouga-2.webp",
  "/images/desert-merzouga-3.webp",
  "/images/desert-merzouga-4.webp",
  "/images/desert-merzouga-5.webp",
  "/images/desert-merzouga-6.webp",
];

const ELEVEN_DAY_IMAGES = [
  "/images/fes-1.webp",
  "/images/fes-tours-2.webp",
  "/images/fes-tours-3.webp",
  "/images/fes-tours-4.webp",
  "/images/fes-tours-5.webp",
  "/images/fes-tours-6.webp",
];

const FES_DESERT_MARRAKECH_IMAGES = [
  "/images/fes-tours-1.webp",
  "/images/fes-tours-2.webp",
  "/images/fes-tours-3.webp",
  "/images/fes-tours-4.webp",
  "/images/fes-tours-5.webp",
  "/images/fes-tours-6.webp",
  "/images/fes-tours-7.webp",
];

const CASABLANCA_MOROCCO_IMAGES = [
  "/images/casablanca-1.webp",
  "/images/fes-tours-1.webp",
  "/images/fes-tours-2.webp",
  "/images/fes-tours-3.webp",
  "/images/fes-tours-4.webp",
  "/images/fes-tours-5.webp",
  "/images/fes-tours-6.webp",
  "/images/fes-tours-7.webp",
];

const MARRAKECH_GUIDE_IMAGES = [
  "/images/local-guide.webp",
];

interface TourCardProps {
  tour: Tour;
  index: number;
  onSelect?: () => void; // deprecated but kept for backward compatibility
}

export default function TourCard({ tour, index }: TourCardProps) {
  const { t, language, path } = useLanguage();
  const formatPrice = (price: string) =>
    price === "On request" ? "On request" : `${t.tours.from} ${price}`;

  const getRange = (key: "group" | "private") => {
    if (!tour.options?.length) {
      return key === "group" ? tour.groupPrice : tour.privatePrice;
    }

    const values = tour.options
      .map((option) => (key === "group" ? option.groupPrice : option.privatePrice))
      .map((value) => Number.parseFloat(value.replace(/[^0-9.]/g, "")))
      .filter((value) => Number.isFinite(value));

    if (!values.length) {
      return key === "group" ? tour.groupPrice : tour.privatePrice;
    }

    const min = Math.min(...values);
    const max = Math.max(...values);
    const currency = tour.currency ?? "€";
    return `${min} ${currency} – ${max} ${currency}`;
  };

  const actionLabel = tour.options ? t.tours.viewActivities : t.tours.viewDetails;
  const tourPath = path(`/tours/${tour.id}`);
  const carouselImages =
    tour.id === "agafay-desert"
      ? AGAFAY_IMAGES
      : tour.id === "palmeraie"
        ? PALMERAIE_IMAGES
        : tour.id === "hot-air-balloon"
          ? [tour.image, ...HOT_AIR_BALLOON_IMAGES]
          : tour.id === "ouzoud-waterfalls"
            ? [tour.image, ...OUZOUD_IMAGES]
            : tour.id === "ourika-valley"
              ? [tour.image, ...OURIKA_IMAGES]
              : tour.id === "essaouira"
                ? [tour.image, ...ESSAOUIRA_IMAGES]
                : tour.id === "ouarzazate-ait-ben-haddou"
                  ? [tour.image, ...OUARZAZATE_IMAGES]
                  : tour.id === "imlil"
                    ? [tour.image, ...IMLIL_IMAGES]
                    : tour.id === "chez-ali"
                      ? CHEZ_ALI_IMAGES
                        : tour.id === "desert-chegaga"
                          ? [tour.image, ...DESERT_CHEGAGA_IMAGES]
                          : tour.id === "desert-merzouga"
                            ? DESERT_MERZOUGA_IMAGES
                            : tour.id === "ultimate-11-day-moroccan-discovery"
                              ? ELEVEN_DAY_IMAGES
                              : tour.id === "fes-desert-marrakech-10-nights"
                                ? FES_DESERT_MARRAKECH_IMAGES
                                : tour.id === "casablanca-morocco-journey"
                                  ? CASABLANCA_MOROCCO_IMAGES
                                      : tour.id === "private-local-guide-marrakech"
                                    ? MARRAKECH_GUIDE_IMAGES
                            : [tour.image];

  return (
    <article
      className="group min-w-0 h-full text-left bg-sand-50 rounded-2xl overflow-hidden card-shadow card-shadow-hover transition-all duration-500 hover:-translate-y-1.5 flex flex-col animate-fade-in-up"
      style={{ animationDelay: `${index * 0.05}s`, opacity: 0 }}
    >
      <div className="relative aspect-[21/15] overflow-hidden">
        <ImageCarousel
          images={carouselImages}
          alt={tour.name}
          className="h-full w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-sand-900/50 to-transparent" />
          <span className="absolute left-4 top-4 z-30 inline-flex items-center rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-terracotta-600 backdrop-blur-sm">
            {getLocalizedCategory(tour.category, language)}
          </span>
          <div className="absolute right-4 top-4 z-30 rounded-full bg-terracotta-500 px-2.5 py-1.5 text-xs font-bold text-white shadow-md">
            {tour.options
              ? `${t.tours.from} ${Number.parseFloat(getRange("group").split(" – ")[0]).toString()} ${tour.currency ?? "€"}`
              : formatPrice(tour.groupPrice)}
          </div>
          <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center gap-2 text-white/90">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span className="text-xs font-medium">{tour.pickUpTime}</span>
            <span className="text-xs text-white/50">·</span>
            <span className="text-xs font-medium">{tour.duration}</span>
          </div>
        </ImageCarousel>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="font-display text-xl font-bold text-sand-900 group-hover:text-terracotta-600 transition-colors">
          <Link to={tourPath}>{tour.name}</Link>
        </h3>
        <p className="flex-grow text-sm text-sand-600 leading-relaxed line-clamp-3">
          {tour.shortDescription}
        </p>

        <div className="rounded-xl border border-sand-200 bg-sand-100/80 p-3 space-y-2.5">
          {tour.perPersonFrom ? (
            <div className="flex items-center justify-between gap-3 rounded-lg bg-terracotta-50 px-2.5 py-2 ring-1 ring-terracotta-100">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta-700">
                {t.tours.from}
              </span>
              <span className="text-end text-sm font-bold text-terracotta-700">
                <span dir="ltr">{tour.groupPrice}</span>{" "}
                <span className="text-xs font-normal">{siteText[language].booking.perPerson}</span>
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3 rounded-lg bg-white/80 px-2.5 py-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-sand-500">
                  {tour.groupPriceLabel ?? t.tours.group}
                </span>
                <span className="text-sm font-bold text-sand-900">{getRange("group")}</span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-terracotta-50 px-2.5 py-2 ring-1 ring-terracotta-100">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta-700">
                  {tour.privatePriceLabel ?? t.tours.private}
                </span>
                <span className="text-sm font-bold text-terracotta-700">{getRange("private")}</span>
              </div>
            </>
          )}
        </div>

        <Link
          to={tourPath}
          className="inline-flex items-center justify-between gap-3 rounded-xl bg-sand-900 px-4 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-terracotta-600"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
