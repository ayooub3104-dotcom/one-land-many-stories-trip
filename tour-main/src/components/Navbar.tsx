import { useEffect, useState } from "react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { contactInfo } from "../data/tours";
import { useLanguage } from "../i18n";

export default function Navbar() {
  const { t, setLanguage, language, languages, dir } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.tours, href: "#tours" },
    { label: t.nav.hammam, href: "#hammam" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-language-menu]")) {
        setLanguageOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const selectedLanguage = languages.find((item) => item.code === language) ?? languages[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-sand-50/95 backdrop-blur-md shadow-md shadow-sand-900/5"
          : "bg-transparent"
      }`}
      dir={dir}
    >
      <nav className="container-px mx-auto flex items-center justify-between py-4 lg:py-5">
        <button
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-2.5 group"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/10 shadow-sm transition-colors duration-500 sm:h-12 sm:w-12 ${
              scrolled ? "border-terracotta-200 bg-terracotta-50" : "bg-white/15 backdrop-blur-sm"
            }`}
          >
            <img
              src="/logo.png"
              alt="One Land, Many Stories trip logo"
              className="h-full w-full rounded-full object-cover"
            />
          </span>
          <span
            className={`truncate font-display text-sm font-bold leading-tight transition-colors duration-500 sm:text-base lg:text-lg ${
              scrolled ? "text-sand-900" : "text-white"
            }`}
          >
            One Land, Many Stories trip
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                scrolled
                  ? "text-sand-700 hover:text-terracotta-600 hover:bg-terracotta-50"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div data-language-menu className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-2 text-xs font-medium transition-colors sm:px-3 ${
                scrolled
                  ? "border-sand-200 bg-white text-sand-700 hover:bg-sand-50"
                  : "border-white/25 bg-white/10 text-white hover:bg-white/15"
              }`}
              aria-label={t.nav.language}
            >
              <Globe className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{selectedLanguage.label}</span>
              <span className="sm:hidden">{selectedLanguage.code.toUpperCase()}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {languageOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-sand-200 bg-white p-2 shadow-lg z-50">
                {languages.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => {
                      setLanguage(option.code);
                      setLanguageOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      language === option.code
                        ? "bg-terracotta-50 text-terracotta-700"
                        : "text-sand-700 hover:bg-sand-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{option.flag}</span>
                      <span>{option.label}</span>
                    </span>
                    {language === option.code && <span className="text-xs">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={`mailto:${contactInfo.email}`}
            className="hidden lg:inline-flex items-center rounded-full border border-white/30 bg-white/5 px-3 py-2 text-sm font-medium text-white transition-colors hover:border-terracotta-300 hover:text-terracotta-200"
          >
            {contactInfo.email}
          </a>
          <a
            href={`https://wa.me/${contactInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-primary !py-2.5 !px-5"
          >
            {t.nav.bookNow}
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-sand-900" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden bg-sand-50/98 backdrop-blur-md border-t border-sand-200 animate-fade-in">
          <div className="container-px mx-auto py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-3 text-left text-sm font-medium text-sand-700 hover:text-terracotta-600 hover:bg-terracotta-50 rounded-lg transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="mt-2 border-t border-sand-200 pt-2">
              <div className="px-2 pb-2">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-sand-500">
                  {t.nav.language}
                </p>
                <div className="space-y-1">
                  {languages.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => {
                        setLanguage(option.code);
                        setMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm ${
                        language === option.code
                          ? "bg-terracotta-50 text-terracotta-700"
                          : "text-sand-700"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{option.flag}</span>
                        <span>{option.native}</span>
                      </span>
                      <span>{option.code.toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <a
              href={`https://wa.me/${contactInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2"
            >
              {t.nav.bookOnWhatsApp}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
