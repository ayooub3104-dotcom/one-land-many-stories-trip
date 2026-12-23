import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getLocalizedTours } from "../data/tours";
import { RELATED_TOURS, siteText } from "../data/siteText";
import { useLanguage } from "../i18n";

/** Three tours to look at next, with their lowest price. */
export default function RelatedTours({ tourId }: { tourId: string }) {
  const { language, path } = useLanguage();
  const ui = siteText[language];
  const tours = getLocalizedTours(language);
  const related = (RELATED_TOURS[tourId] ?? []).flatMap((id) => tours.find((tour) => tour.id === id) ?? []);
  if (!related.length) return null;

  return (
    <section>
      <h2 className="mb-4 font-display text-2xl font-bold text-sand-900">{ui.relatedTours}</h2>
      <ul className="space-y-3">
        {related.map((tour) => (
          <li key={tour.id}>
            <Link
              to={path(`/tours/${tour.id}`)}
              className="flex items-center justify-between gap-4 rounded-xl border border-sand-200 bg-sand-50 px-5 py-4 font-semibold text-sand-900 transition-colors hover:border-terracotta-300 hover:text-terracotta-600"
            >
              <span>
                {tour.name}
                <span className="block text-sm font-normal text-sand-600">{tour.duration}</span>
              </span>
              <ArrowRight className="h-5 w-5 flex-shrink-0 rtl:rotate-180" />
            </Link>
          </li>
        ))}
      </ul>
      <Link to={path("/#tours")} className="mt-4 inline-block font-medium text-terracotta-600 hover:text-terracotta-700">
        {ui.viewAllTours}
      </Link>
    </section>
  );
}
