import { useEffect } from "react";
import { X, Clock, CheckCircle2, Users, User, Calendar, MessageCircle } from "lucide-react";
import { getLocalizedCategory, type Tour } from "../data/tours";
import { getTourWhatsAppLink } from "../data/tours";
import { useLanguage } from "../i18n";
import ImageCarousel from "./ImageCarousel";

const AGAFAY_IMAGES = [
  "/Agafay Desert 6.jpeg",
  "/Agafay Desert 5.jpeg",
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

interface TourDetailProps {
  tour: Tour;
  onClose: () => void;
}

export default function TourDetail({ tour, onClose }: TourDetailProps) {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEsc);
    };
  }, [onClose]);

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

  const whatsappLink = getTourWhatsAppLink(tour);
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
                            : tour.id === "private-local-guide-marrakech"
                              ? ["/local-guide.jpg"]
                              : [tour.image];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-sand-900/60 backdrop-blur-sm" />

      <div
        className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onClose();
          }}
          className="absolute right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-sand-700 shadow-md backdrop-blur-sm transition-colors hover:bg-sand-100"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-64 overflow-hidden rounded-t-2xl sm:h-80">
          <ImageCarousel
            images={carouselImages}
            alt={tour.name}
            className="h-full w-full"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-sand-900/70 via-sand-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 z-30 p-6">
              <span className="mb-3 inline-block rounded-full bg-terracotta-500 px-3 py-1.5 text-xs font-semibold text-white">
                {getLocalizedCategory(tour.category, language)}
              </span>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {tour.name}
              </h2>
            </div>
          </ImageCarousel>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-sand-700 leading-relaxed mb-6">{tour.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
              <Clock className="h-5 w-5 text-terracotta-500 flex-shrink-0" />
              <div>
                <p className="text-xs text-sand-500">{t.detail.pickup}</p>
                <p className="text-sm font-semibold text-sand-900">{tour.pickUpTime}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
              <Calendar className="h-5 w-5 text-terracotta-500 flex-shrink-0" />
              <div>
                <p className="text-xs text-sand-500">{t.tours.details}</p>
                <p className="text-sm font-semibold text-sand-900">{tour.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
              <CheckCircle2 className="h-5 w-5 text-terracotta-500 flex-shrink-0" />
              <div>
                <p className="text-xs text-sand-500">{t.detail.package}</p>
                <p className="text-sm font-semibold text-sand-900">{tour.inclusions}</p>
              </div>
            </div>
          </div>

          <h3 className="font-display text-lg font-semibold text-sand-900 mb-3">
            Highlights
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
            {tour.highlights.map((highlight, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-sand-700">
                <CheckCircle2 className="h-4 w-4 text-teal-500 flex-shrink-0 mt-0.5" />
                {highlight}
              </li>
            ))}
          </ul>

          <h3 className="font-display text-lg font-semibold text-sand-900 mb-3">
            {t.detail.pricing}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-sand-50 rounded-xl p-5 border border-sand-200">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-sand-600" />
                <p className="text-sm font-semibold text-sand-700">
                  {tour.groupPriceLabel ?? t.detail.groupPrice}
                </p>
              </div>
              {!tour.groupPriceLabel && (
                <p className="text-xs text-sand-500 mb-1">{t.detail.perPerson}</p>
              )}
              <p className="font-display text-2xl font-bold text-sand-900">
                {tour.options ? getRange("group") : tour.groupPrice}
              </p>
            </div>
            <div className="bg-terracotta-50 rounded-xl p-5 border border-terracotta-200">
              <div className="flex items-center gap-2 mb-2">
                <User className="h-5 w-5 text-terracotta-600" />
                <p className="text-sm font-semibold text-terracotta-700">
                  {tour.privatePriceLabel ?? t.detail.privatePrice}
                </p>
              </div>
              {!tour.privatePriceLabel && (
                <p className="text-xs text-terracotta-600 mb-1">{t.detail.forTwo}</p>
              )}
              <p className="font-display text-2xl font-bold text-terracotta-700">
                {tour.options ? getRange("private") : tour.privatePrice}
              </p>
            </div>
          </div>

          {tour.options && (
            <div className="mb-6">
              <h3 className="font-display text-lg font-semibold text-sand-900 mb-3">
                {t.detail.availablePackages}
              </h3>
              <div className="space-y-3">
                {tour.options.map((option, index) => (
                  <div
                    key={`${tour.id}-${option.title}-${index}`}
                    className="rounded-2xl border border-sand-200 bg-sand-50 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-sand-500 mb-1">
                          {t.detail.package} {index + 1}
                        </p>
                        <p className="text-sm font-semibold text-sand-900 leading-relaxed">
                          {option.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 whitespace-nowrap">
                        <Clock className="h-3.5 w-3.5" />
                        {option.pickUpTime}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="rounded-lg bg-white px-3 py-2 border border-sand-200">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sand-500">
                          {t.detail.group}
                        </p>
                        <p className="mt-1 text-sm font-bold text-sand-900">
                          {option.groupPrice}
                        </p>
                      </div>
                      <div className="rounded-lg bg-white px-3 py-2 border border-sand-200">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sand-500">
                          {t.detail.private}
                        </p>
                        <p className="mt-1 text-sm font-bold text-sand-900">
                          {option.privatePrice}
                        </p>
                      </div>
                      <div className="rounded-lg bg-terracotta-50 px-3 py-2 border border-terracotta-100">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta-600">
                          {t.detail.pickup}
                        </p>
                        <p className="mt-1 text-sm font-bold text-terracotta-700">
                          {option.pickUpTime}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <MessageCircle className="h-5 w-5" />
            {t.detail.bookWhatsApp}
          </a>
        </div>
      </div>
    </div>
  );
}
