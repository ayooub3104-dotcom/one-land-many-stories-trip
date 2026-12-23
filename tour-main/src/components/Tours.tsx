import { useState, useMemo } from "react";
import {
  getLocalizedCategory,
  getLocalizedTours,
  categories,
} from "../data/tours";
import { useLanguage } from "../i18n";
import { siteText } from "../data/siteText";
import TourCard from "./TourCard";

// Day trips first: that is what most visitors in Marrakech look for.
const DAY_TRIP_ORDER = ["agafay-desert", "ouzoud-waterfalls", "hot-air-balloon", "essaouira", "ourika-valley", "desert-merzouga"];

export default function Tours() {
  const { t, language } = useLanguage();
  const localizedTours = useMemo(() => getLocalizedTours(language), [language]);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredTours = useMemo(() => {
    if (activeCategory === "All") {
      const rank = (id: string) => {
        const index = DAY_TRIP_ORDER.indexOf(id);
        return index === -1 ? DAY_TRIP_ORDER.length : index;
      };
      const isLongTour = (id: string) =>
        ["ultimate-11-day-moroccan-discovery", "casablanca-morocco-journey", "fes-desert-marrakech-10-nights"].includes(id);
      return [...localizedTours].sort(
        (a, b) => Number(isLongTour(a.id)) - Number(isLongTour(b.id)) || rank(a.id) - rank(b.id),
      );
    }

    return localizedTours.filter(
      (tour) => getLocalizedCategory(tour.category, language) === activeCategory
    );
  }, [activeCategory, localizedTours, language]);

  const filterOptions: string[] = [
    t.tours.all,
    ...categories.map((category) => getLocalizedCategory(category, language)),
  ];

  return (
    <section id="tours" className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-terracotta-600 font-semibold text-sm uppercase tracking-widest mb-3">
            {t.tours.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-sand-900 mb-4">
            {siteText[language].toursHeading}
          </h2>
          <p className="text-lg text-sand-600 max-w-2xl mx-auto">
            {siteText[language].toursText}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {filterOptions.map((option) => {
            const isAll = option === t.tours.all;
            const isActive = activeCategory === (isAll ? "All" : option);

            return (
              <button
                key={isAll ? "all" : option}
                onClick={() => setActiveCategory(isAll ? "All" : option)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-terracotta-500 text-white shadow-md shadow-terracotta-500/30"
                    : "bg-sand-100 text-sand-700 hover:bg-sand-200"
                }`}
              >
                {option === t.tours.all ? t.tours.all : option}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7 xl:grid-cols-3 xl:gap-8">
          {filteredTours.map((tour, i) => (
            <TourCard key={tour.id} tour={tour} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
