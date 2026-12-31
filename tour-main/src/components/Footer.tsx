import { Phone, Mail, MapPin, Globe, Facebook } from "lucide-react";
import { contactInfo, getLocalizedCategory, getLocalizedTours } from "../data/tours";
import { useLocation } from "react-router-dom";
import { blogUi } from "../data/blogUi";
import { useLanguage } from "../i18n";
import { PROFILES, localizePath, stripLanguage } from "../lang";
import { searchName } from "../seo";

const POPULAR = ["agafay-desert", "ouzoud-waterfalls", "hot-air-balloon", "essaouira", "desert-merzouga", "ourika-valley", "imlil", "private-local-guide-marrakech"];
const MULTI_DAY = ["ultimate-11-day-moroccan-discovery", "casablanca-morocco-journey", "fes-desert-marrakech-10-nights", "desert-chegaga"];

export default function Footer() {
  const { t, language, languages, path } = useLanguage();
  const { pathname } = useLocation();
  const localizedTours = getLocalizedTours(language);
  return (
    <footer className="bg-sand-900 border-t border-white/5">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden bg-terracotta-500">
                <img
                  src="/images/logo-96.webp"
                  alt="One Land, Many Stories trip logo"
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover"
                />
              </span>
              <span className="font-display text-lg font-bold leading-tight text-white">
                One Land, Many Stories trip
              </span>
            </div>
            <p className="text-sm text-sand-400 leading-relaxed">
              {t.footer.description}
            </p>
            {/* Social Media Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://facebook.com/profile.php?id=61593375271673"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-terracotta-500 transition-colors"
              >
                <Facebook className="h-5 w-5 text-white" />
              </a>
            </div>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href={PROFILES.googleMaps} target="_blank" rel="noopener noreferrer" className="text-sand-300 underline underline-offset-4 hover:text-terracotta-400">
                Google Maps
              </a>
              <a href={PROFILES.tripadvisor} target="_blank" rel="noopener noreferrer" className="text-sand-300 underline underline-offset-4 hover:text-terracotta-400">
                Tripadvisor
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-4">
              {t.footer.quickLinks}
            </h2>
            <ul className="space-y-2.5">
              <li>
                <a href={path("/#home")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href={path("/#tours")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.tours}
                </a>
              </li>
              <li>
                <a href={path("/hammam")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.hammam}
                </a>
              </li>
              <li>
                <a href={path("/#about")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href={path("/blog")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {blogUi[language].eyebrow}
                </a>
              </li>
              <li>
                <a href={path("/#contact")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
            <h2 className="mb-4 mt-8 font-display text-sm font-semibold uppercase tracking-wide text-white">
              {getLocalizedCategory("Multi-Day Desert Trips", language)}
            </h2>
            <ul className="space-y-2.5">
              {MULTI_DAY.map((id) => (
                <li key={id}>
                  <a href={path(`/tours/${id}`)} className="text-sm text-sand-400 transition-colors hover:text-terracotta-400">
                    {searchName(id, language)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-4">
              {t.nav.popularTours}
            </h2>
            <ul className="space-y-2.5">
              {POPULAR.flatMap((id) => localizedTours.find((tour) => tour.id === id) ?? []).map((tour) => (
                <li key={tour.id}>
                  <a href={path(`/tours/${tour.id}`)} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors text-left">
                    {tour.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-4">
              {t.footer.contact}
            </h2>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${contactInfo.phoneRaw}`} className="flex items-start gap-2.5 text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  <Phone className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-start gap-2.5 text-sm text-sand-400 hover:text-terracotta-400 transition-colors"
                >
                  <Mail className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <a href={`https://${contactInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  <Globe className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  {contactInfo.website}
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/maps/search/?api=1&query=Marrakesh+Derb+Tizougarine+rue+Dar+El+Bacha+40030+Marrakech+Morocco"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-sand-400 hover:text-terracotta-400 transition-colors"
                >
                  <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold text-sand-300">Marrakech, Morocco</span>
                    <span className="block text-xs text-sand-500 mt-1">{contactInfo.address}</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 text-center">
          {/* Plain links to each translation, so search engines can follow them. */}
          <nav aria-label={t.nav.language} className="mb-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {languages.map((item) => (
              <a
                key={item.code}
                href={localizePath(stripLanguage(pathname), item.code)}
                hrefLang={item.code}
                lang={item.code}
                className={`text-sm transition-colors hover:text-terracotta-400 ${item.code === language ? "text-white" : "text-sand-400"}`}
              >
                {item.native}
              </a>
            ))}
          </nav>
          <p className="text-sm text-sand-500">
            {t.footer.rights.replace("{year}", String(new Date().getFullYear()))}
          </p>
        </div>
      </div>
    </footer>
  );
}
