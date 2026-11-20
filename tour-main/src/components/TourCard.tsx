import { Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getLocalizedCategory, type Tour } from "../data/tours";
import { useLanguage } from "../i18n";
import ImageCarousel from "./ImageCarousel";

const AGAFAY_IMAGES = [
  "/Agafay Desert 5.jpeg",
  "/Agafay Desert 6.jpeg",
  "/Agafay Desert 4.jpeg",
  "/Agafay Desert 3.jpeg",
  "/Agafay Desert 2.jpeg",
  "/Agafay Desert 1.jpeg",
];

const PALMERAIE_IMAGES = [
  "/Palmeraie 1.jpeg",
  "/Palmeraie 2.jpeg",
  "/Palmeraie 3.jpeg",
  "/Palmeraie 4.jpeg",
  "/Palmeraie 5.jpeg",
];

const HOT_AIR_BALLOON_IMAGES = [
  "/hot air balloon 1.jpeg",
  "/hot air balloon 2.jpeg",
  "/hot air balloon 3.jpeg",
  "/hot air balloon 4.jpeg",
  "/hot air balloon 5.jpeg",
];

const OUZOUD_IMAGES = [
  "/ouzoud waterfalls 1.jpeg",
  "/ouzoud waterfalls 2.jpeg",
  "/ouzoud waterfalls 3.jpeg",
  "/ouzoud waterfalls 4.jpeg",
  "/ouzoud waterfalls 5.jpeg",
];

const OURIKA_IMAGES = [
  "/Ourika Valley 1.jpeg",
  "/Ourika Valley 2.jpeg",
  "/Ourika Valley 3.jpeg",
  "/Ourika Valley 4.jpeg",
  "/Ourika Valley 5.jpeg",
];

const ESSAOUIRA_IMAGES = [
  "/essaouira 1.jpg",
  "/essaouira 2.webp",
  "/Essaouira 3.webp",
  "/Essaouira 6.webp",
  "/essaouira 4.jpg",
];

const OUARZAZATE_IMAGES = [
  "/Ouarzazate & Aït Ben Haddou 1.jpg",
  "/Ouarzazate & Aït Ben Haddou 2.jpg",
  "/Ouarzazate & Aït Ben Haddou 3.jpeg",
  "/Ouarzazate & Aït Ben Haddou 4.jpg",
  "/Ouarzazate & Aït Ben Haddou 5.avif",
];

const IMLIL_IMAGES = [
  "/Imlil (Atlas Mountains) 1.webp",
  "/Imlil (Atlas Mountains) 2.jpg",
  "/Imlil (Atlas Mountains) 3.jpg",
  "/Imlil (Atlas Mountains) 4.jpg",
  "/Imlil (Atlas Mountains) 5.jpg",
];

const CHEZ_ALI_IMAGES = [
  "/Chez Ali Dinner Show 1.jpg",
  "/Chez Ali Dinner Show 2.jpg",
  "/Chez Ali Dinner Show 3.jpg",
  "/Chez Ali Dinner Show 4.jpg",
  "/Chez Ali Dinner Show 5.jpg",
  "/Chez Ali Dinner Show 6.jpg",
];

const DESERT_CHEGAGA_IMAGES = [
  "/Desert Chegaga 1.jpg",
  "/Desert Chegaga 2.jpg",
  "/Desert Chegaga 3.jpg",
  "/Desert Chegaga 4.jpg",
  "/Desert Chegaga 5.jpg",
];

const DESERT_MERZOUGA_IMAGES = [
  "/Desert Merzouga 1.jpg",
  "/Desert Merzouga 2.jpeg",
  "/Desert Merzouga 3.webp",
  "/Desert Merzouga 4.jpg",
  "/Desert Merzouga 5.webp",
  "/Desert Merzouga 6.jpg",
];

const ELEVEN_DAY_IMAGES = [
  "/fes 1.png",
  "/fes 2.png",
  "/fes 3.png",
  "/fes 4.png",
  "/fes 5.png",
  "/fes 6.png",
];

const FES_DESERT_MARRAKECH_IMAGES = [
  "/Fes Tours 1.png",
  "/Fes Tours 2.png",
  "/Fes Tours 3.png",
  "/Fes Tours 4.png",
  "/Fes Tours 5.png",
  "/Fes Tours 6.png",
  "/Fes Tours 7.png",
];

const CASABLANCA_MOROCCO_IMAGES = [
  "/Casablanca 1.png",
  "/Fes Tours 1.png",
  "/Fes Tours 2.png",
  "/Fes Tours 3.png",
  "/Fes Tours 4.png",
  "/Fes Tours 5.png",
  "/Fes Tours 6.png",
  "/Fes Tours 7.png",
];

const MARRAKECH_GUIDE_IMAGES = [
  "/local-guide.jpg",
];

interface TourCardProps {
  tour: Tour;
  index: number;
  onSelect?: () => void; // deprecated but kept for backward compatibility
}

export default function TourCard({ tour, index }: TourCardProps) {
  const { t, language } = useLanguage();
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
  const tourPath = `/tours/${tour.id}`;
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
