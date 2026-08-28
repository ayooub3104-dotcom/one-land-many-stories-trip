import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { contactInfo, getLocalizedTours } from "../data/tours";
import { useLanguage } from "../i18n";

export default function Footer() {
  const { t, language } = useLanguage();
  const localizedTours = getLocalizedTours(language);
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-sand-900 border-t border-white/5">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden bg-terracotta-500">
                <img
                  src="/logo.png"
                  alt="One Land, Many Stories trip logo"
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
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => scrollTo("#home")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("#tours")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.tours}
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("#about")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo("#contact")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-4">
              {t.nav.popularTours}
            </h4>
            <ul className="space-y-2.5">
              {localizedTours.slice(0, 5).map((tour) => (
                <li key={tour.id}>
                  <button onClick={() => scrollTo("#tours")} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors text-left">
                    {tour.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-4">
              {t.footer.contact}
            </h4>
            <ul className="space-y-3">
              <li>
                <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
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
              <li className="flex items-start gap-2.5 text-sm text-sand-400">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                {contactInfo.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 text-center">
          <p className="text-sm text-sand-500">
            {t.footer.rights.replace("{year}", String(new Date().getFullYear()))}
          </p>
        </div>
      </div>
    </footer>
  );
}
