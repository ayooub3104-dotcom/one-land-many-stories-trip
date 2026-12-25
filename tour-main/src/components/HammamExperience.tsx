import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Bath,
  Clock3,
  Leaf,
  Sparkles,
  Star,
  Waves,
} from "lucide-react";
import { useLanguage } from "../i18n";
import { Link } from "react-router-dom";
import { HAMMAM_PACKAGES, hammamPhotos } from "../data/hammam";
import { hammamGuideLink } from "../data/hammamLink";
import { CARD_WIDTH, srcSetFor } from "../images";
import { reportLead } from "../lead";
import { siteText } from "../data/siteText";

const priceText = (index: number) => `${HAMMAM_PACKAGES[index].mad} MAD / €${HAMMAM_PACKAGES[index].eur}`;

export default function HammamExperience({ showGuideLink = false }: { showGuideLink?: boolean }) {
  const { t, language, path } = useLanguage();

  const hammamPackages = [
    {
      id: "essential-hammam",
      name: t.hammam.packages.essential,
      price: priceText(0),
      badge: t.hammam.classicRitual,
      accent: "from-[#d8b38b] via-[#c8895d] to-[#a8633f]",
      includes: t.hammam.includes.essential,
    },
    {
      id: "rejuvenating-hammam",
      name: t.hammam.packages.rejuvenating,
      price: priceText(1),
      badge: t.hammam.mostLoved,
      accent: "from-[#c07c56] via-[#a55f3d] to-[#7a4330]",
      includes: t.hammam.includes.rejuvenating,
    },
    {
      id: "vip-luxury-hammam",
      name: t.hammam.packages.vip,
      price: priceText(2),
      badge: t.hammam.bestValue,
      accent: "from-[#b77a4a] via-[#8f5237] to-[#613427]",
      includes: t.hammam.includes.vip,
    },
  ] as const;

  const [selectedPackage, setSelectedPackage] = useState<(typeof hammamPackages)[number] | null>(null);
  const [intent, setIntent] = useState<"book" | "inquire">("book");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("2");

  // Set after load so the prebuilt page and the browser agree.
  const [today, setToday] = useState<string>();
  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const formOpen = selectedPackage !== null;
  useEffect(() => {
    if (!formOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPackage(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [formOpen]);

  const whatsappText = useMemo(() => {
    if (!selectedPackage) return "";

    const message = intent === "book"
      ? `Hello! I would like to book the "${selectedPackage.name}" package for my hammam experience.`
      : `Hello! I would like to inquire about the "${selectedPackage.name}" package for my hammam experience.`;

    return encodeURIComponent(
      `${message}\n\n` +
        `Name: ${name || t.hammam.notProvided}\n` +
        `Email: ${email || t.hammam.notProvided}\n` +
        `Preferred date: ${date || t.hammam.notSpecified}\n` +
        `Guests: ${people || t.hammam.notSpecified}\n` +
        `Package: ${selectedPackage.name}`
    );
  }, [selectedPackage, intent, name, email, date, people, t.hammam.notProvided, t.hammam.notSpecified]);

  const openBooking = (pkg: (typeof hammamPackages)[number], action: "book" | "inquire") => {
    setSelectedPackage(pkg);
    setIntent(action);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedPackage) return;

    const message = `https://wa.me/212667855132?text=${whatsappText}`;
    window.open(message, "_blank", "noopener,noreferrer");
    reportLead("hammam_form");
    setSelectedPackage(null);
    setName("");
    setEmail("");
    setDate("");
    setPeople("2");
  };

  return (
    <section id="hammam" className="section-py relative overflow-hidden bg-[#f8f0e4]">
      <div className="absolute inset-0 opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(195,128,77,0.18),_transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(90,58,45,0.03)_0%,rgba(90,58,45,0.02)_30%,transparent_100%)]" />
      </div>

      <div className="relative container-px mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9c3a2] bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7d5237] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            {t.hammam.eyebrow}
          </div>
          <h2 className="font-display text-3xl font-bold text-[#2d1d12] sm:text-4xl lg:text-5xl">
            {t.hammam.heading}
          </h2>
          <p className="mt-4 text-base text-[#634832] sm:text-lg">
            {t.hammam.text}
          </p>
          {showGuideLink && (
            <Link
              to={path("/hammam")}
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-[#7d3f22] underline underline-offset-4 hover:text-[#5a2c17]"
            >
              {hammamGuideLink[language]}
            </Link>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {hammamPackages.map((pkg, index) => (
            <article
              key={pkg.id}
              className={`group relative overflow-hidden rounded-[28px] border border-[#e8d5b7] bg-white/85 shadow-lg shadow-[#5a3a2d]/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#5a3a2d]/10 ${
                index === 2 ? "ring-2 ring-[#b77a4a]/50" : ""
              }`}
            >
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${pkg.accent}`} />

              <div className="relative p-6">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <span className="rounded-full border border-[#e1c8a5] bg-[#f7eee3] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7a4c35]">
                    {pkg.badge}
                  </span>
                  {index === 2 && (
                    <span className="rounded-full bg-[#c88a5b] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                      {t.hammam.mostPopular}
                    </span>
                  )}
                </div>

                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f4e4d1] text-[#8a562f]">
                    {index === 0 ? <Bath className="h-5 w-5" /> : index === 1 ? <Leaf className="h-5 w-5" /> : <Star className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#8d6b53]">{t.hammam.signatureRitual}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#2d1d12]">
                      {pkg.name}
                    </h3>
                  </div>
                </div>

                <div className="mb-5 rounded-2xl border border-[#ecd8bd] bg-[#fffaf3] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#86614c]">{t.hammam.from}</span>
                    <span className="font-display text-3xl font-bold text-[#2d1d12]">{pkg.price}</span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-[#4b3326]">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#efe0ca] text-[#7d4d2d]">
                        <Waves className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openBooking(pkg, "book")}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#b86f49] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#b86f49]/20 transition-all duration-300 hover:bg-[#a75c3b] hover:shadow-lg hover:shadow-[#b86f49]/25"
                  >
                    {t.hammam.bookNow}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openBooking(pkg, "inquire")}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#d2b594] bg-[#f8efe5] px-5 py-3 text-sm font-semibold text-[#6b422d] transition-all duration-300 hover:bg-[#f3e5d5]"
                  >
                    {t.hammam.inquireNow}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-20" aria-labelledby="hammam-gallery-title">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h3 id="hammam-gallery-title" className="font-display text-3xl font-bold text-[#2d1d12] sm:text-4xl">
              {t.gallery.title}
            </h3>
            <p className="mt-3 text-base text-[#634832] sm:text-lg">
              {t.gallery.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 10 }, (_, index) => {
              const imageNumber = index + 1;
              return (
                <figure
                  key={imageNumber}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e8d5b7] bg-[#f0e2d0] shadow-sm"
                >
                  <img
                    src={`/images/hammam-${imageNumber}.webp`}
                    srcSet={srcSetFor(`/images/hammam-${imageNumber}.webp`)}
                    sizes={CARD_WIDTH}
                    alt={hammamPhotos[language][index]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[#5a3a2d]/0 transition duration-500 group-hover:bg-[#5a3a2d]/20" />
                </figure>
              );
            })}
          </div>
        </section>
      </div>

      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f120e]/60 p-4 backdrop-blur-sm">
          <div role="dialog" aria-modal="true" aria-labelledby="hammam-form-title" className="w-full max-w-lg rounded-[28px] bg-[#fffaf3] p-6 shadow-2xl shadow-[#1f120e]/20 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8d6b53]">
                  {intent === "book" ? t.hammam.reserve : t.hammam.askAbout}
                </p>
                <h3 id="hammam-form-title" className="mt-2 font-display text-2xl font-bold text-[#2d1d12]">
                  {selectedPackage.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPackage(null)}
                className="rounded-full border border-[#e1cfb0] bg-white px-3 py-1.5 text-sm font-medium text-[#6a4537]"
              >
                {t.hammam.close}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="hammam-name" className="mb-1.5 block text-sm font-medium text-[#4b3326]">{t.hammam.form.name}</label>
                <input
                  type="text"
                  id="hammam-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#e7d2b3] bg-[#fff] px-4 py-3 text-[#2d1d12] outline-none transition focus:border-[#b86f49] focus:ring-2 focus:ring-[#e7c0a3]"
                  placeholder={t.hammam.form.placeholderName}
                />
              </div>

              <div>
                <label htmlFor="hammam-email" className="mb-1.5 block text-sm font-medium text-[#4b3326]">{t.hammam.form.email} <span className="font-normal">({siteText[language].optional})</span></label>
                <input
                  type="email"
                  id="hammam-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#e7d2b3] bg-[#fff] px-4 py-3 text-[#2d1d12] outline-none transition focus:border-[#b86f49] focus:ring-2 focus:ring-[#e7c0a3]"
                  placeholder={t.hammam.form.placeholderEmail}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hammam-date" className="mb-1.5 block text-sm font-medium text-[#4b3326]">{t.hammam.form.preferredDate}</label>
                  <input
                    type="date"
                    id="hammam-date"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#e7d2b3] bg-[#fff] px-4 py-3 text-[#2d1d12] outline-none transition focus:border-[#b86f49] focus:ring-2 focus:ring-[#e7c0a3]"
                  />
                </div>
                <div>
                  <label htmlFor="hammam-people" className="mb-1.5 block text-sm font-medium text-[#4b3326]">{t.hammam.form.guests}</label>
                  <input
                    type="number"
                    id="hammam-people"
                    min="1"
                    value={people}
                    onChange={(e) => setPeople(e.target.value)}
                    className="w-full rounded-xl border border-[#e7d2b3] bg-[#fff] px-4 py-3 text-[#2d1d12] outline-none transition focus:border-[#b86f49] focus:ring-2 focus:ring-[#e7c0a3]"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#eadcbe] bg-[#f7efe6] p-3 text-sm text-[#5f3f30]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium">{t.hammam.package}</span>
                  <span className="font-semibold text-[#2d1d12]">{selectedPackage.price}</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[#774d35]">
                  <Clock3 className="h-4 w-4" />
                  <span>{t.hammam.heading}</span>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#b86f49] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#b86f49]/20 transition-all duration-300 hover:bg-[#a75c3b]"
              >
                {intent === "book" ? t.hammam.form.submitBook : t.hammam.form.submitAsk}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
