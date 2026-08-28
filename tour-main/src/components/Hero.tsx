import { ChevronDown, MapPin } from "lucide-react";
import { useLanguage } from "../i18n";

export default function Hero() {
  const { t } = useLanguage();

  const scrollToTours = () => {
    const el = document.querySelector("#tours");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/24193958/pexels-photo-24193958.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Agafay Desert at sunset with camels"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-900/60 via-sand-900/40 to-sand-900/70" />
      </div>

      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 animate-fade-in-up">
          <MapPin className="h-4 w-4 text-terracotta-300" />
          <span className="text-sm text-white/90 font-medium">{t.hero.location}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          {t.hero.titleLine1}
          <br />
          <span className="text-terracotta-300">{t.hero.titleLine2}</span> {t.hero.titleLine3}
        </h1>

        <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          {t.hero.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <button onClick={scrollToTours} className="btn-primary">
            {t.hero.exploreTours}
          </button>
          <button onClick={scrollToContact} className="btn-secondary">
            {t.hero.contactUs}
          </button>
        </div>
      </div>

      <button
        onClick={scrollToTours}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
}
