import { useState, useMemo } from "react";
import {
  getLocalizedCategory,
  getLocalizedTours,
  categories,
  type Tour,
  type TourCategory,
} from "../data/tours";
import { useLanguage } from "../i18n";
import TourCard from "./TourCard";
import TourDetail from "./TourDetail";

export default function Tours() {
  const { t, language } = useLanguage();
  const localizedTours = useMemo(() => getLocalizedTours(language), [language]);
  const [activeCategory, setActiveCategory] = useState<TourCategory | "All">("All");
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  const filteredTours = useMemo(() => {
    if (activeCategory === "All") return localizedTours;
    return localizedTours.filter((tour) => tour.category === activeCategory);
  }, [activeCategory, localizedTours]);

  const filterOptions: (TourCategory | "All")[] = [
    t.tours.all as "All",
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
            {t.tours.heading}
          </h2>
          <p className="text-lg text-sand-600 max-w-2xl mx-auto">
            {t.tours.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {filterOptions.map((option) => {
            const isAll = option === t.tours.all;
            const isActive = activeCategory === (isAll ? "All" : option as TourCategory);

            return (
              <button
                key={isAll ? "all" : option}
                onClick={() => setActiveCategory(isAll ? "All" : (option as TourCategory))}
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
            <TourCard
              key={tour.id}
              tour={tour}
              index={i}
              onSelect={() => setSelectedTour(tour)}
            />
          ))}
        </div>
      </div>

      {selectedTour && (
        <TourDetail tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
    </section>
  );
}
