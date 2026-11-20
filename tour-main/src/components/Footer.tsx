import { Phone, Mail, MapPin, Globe, Facebook, Instagram, Youtube } from "lucide-react";
import { contactInfo, getLocalizedTours } from "../data/tours";
import { useLanguage } from "../i18n";

export default function Footer() {
  const { t, language } = useLanguage();
  const localizedTours = getLocalizedTours(language);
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
            {/* Social Media Links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://facebook.com/profile.php?id=61593375271673"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-terracotta-500 transition-colors"
              >
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a
                href="https://instagram.com/onelandmanystories"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-terracotta-500 transition-colors"
              >
                <Instagram className="h-5 w-5 text-white" />
              </a>
              <a
                href="https://youtube.com/@onelandmanystories"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-terracotta-500 transition-colors"
              >
                <Youtube className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white uppercase tracking-wide mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="/#home" className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="/#tours" className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.tours}
                </a>
              </li>
              <li>
                <a href="/#about" className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors">
                  {t.nav.contact}
                </a>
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
                  <a href={`/tours/${tour.id}`} className="text-sm text-sand-400 hover:text-terracotta-400 transition-colors text-left">
                    {tour.name}
                  </a>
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
          <p className="text-sm text-sand-500">
            {t.footer.rights.replace("{year}", String(new Date().getFullYear()))}
          </p>
        </div>
      </div>
    </footer>
  );
}
