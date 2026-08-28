import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Globe, MessageCircle, Send, User, Calendar, Users } from "lucide-react";
import { contactInfo, getLocalizedTours } from "../data/tours";
import { useLanguage } from "../i18n";

export default function Contact() {
  const { t, language } = useLanguage();
  const localizedTours = getLocalizedTours(language);
  const [form, setForm] = useState({
    name: "",
    email: "",
    tour: "",
    date: "",
    people: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello! I'd like to book a tour with One Land, Many Stories trip.\n\n` +
        `Name: ${form.name}\n` +
        `Email: ${form.email}\n` +
        `Tour: ${form.tour || "Not specified"}\n` +
        `Preferred date: ${form.date || "Not specified"}\n` +
        `Number of people: ${form.people || "Not specified"}`
    );
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${message}`, "_blank");
  };

  const contactCards = [
    {
      icon: Phone,
      label: t.contact.phone,
      value: contactInfo.phone,
      href: `https://wa.me/${contactInfo.whatsapp}`,
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
    },
    {
      icon: Globe,
      label: t.contact.website,
      value: contactInfo.website,
      href: `https://${contactInfo.website}`,
    },
    {
      icon: MapPin,
      label: t.contact.address,
      value: contactInfo.address,
      href: null,
    },
  ];

  return (
    <section id="contact" className="section-py bg-sand-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-terracotta-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative container-px mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-terracotta-400 font-semibold text-sm uppercase tracking-widest mb-3">
            {t.contact.getInTouch}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.contact.bookAdventure}
          </h2>
          <p className="text-lg text-sand-300 max-w-2xl mx-auto">
            {t.contact.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4">
            {contactCards.map((card, i) => {
              const isEmailCard = card.label === t.contact.email;
              const content = (
                <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-terracotta-500/20 flex-shrink-0">
                    <card.icon className="h-6 w-6 text-terracotta-400" />
                  </div>
                  <div>
                    <p className="text-xs text-sand-400 uppercase tracking-wide mb-1">
                      {card.label}
                    </p>
                    {isEmailCard ? (
                      <a
                        href={card.href ?? undefined}
                        className="text-white font-medium underline decoration-terracotta-400/80 underline-offset-4 break-all"
                      >
                        {card.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{card.value}</p>
                    )}
                  </div>
                </div>
              );
              return card.href && !isEmailCard ? (
                <a
                  key={i}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}

            <a
              href={`https://wa.me/${contactInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full mt-2"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 sm:p-8 card-shadow"
          >
            <h3 className="font-display text-xl font-bold text-sand-900 mb-5">
              {t.contact.quickBooking}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1.5">
                  {t.contact.yourName}
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-sand-400" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sand-900 placeholder-sand-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500/40 focus:border-terracotta-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1.5">
                  {t.contact.email}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-sand-400" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sand-900 placeholder-sand-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500/40 focus:border-terracotta-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1.5">
                  {t.contact.selectTour}
                </label>
                <select
                  value={form.tour}
                  onChange={(e) => setForm({ ...form, tour: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sand-900 focus:outline-none focus:ring-2 focus:ring-terracotta-500/40 focus:border-terracotta-400 transition-all"
                >
                  <option value="">{t.contact.chooseTour}</option>
                  {localizedTours.map((tour) => (
                    <option key={tour.id} value={tour.name}>
                      {tour.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1.5">
                    {t.contact.preferredDate}
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-sand-400 pointer-events-none" />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sand-900 focus:outline-none focus:ring-2 focus:ring-terracotta-500/40 focus:border-terracotta-400 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1.5">
                    {t.contact.people}
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-sand-400" />
                    <input
                      type="number"
                      min="1"
                      value={form.people}
                      onChange={(e) => setForm({ ...form, people: e.target.value })}
                      placeholder="2"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sand-900 placeholder-sand-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500/40 focus:border-terracotta-400 transition-all"
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className="btn-primary w-full mt-2">
                <Send className="h-4 w-4" />
                {t.contact.sendEnquiry}
              </button>
              <p className="text-xs text-sand-500 text-center">
                {t.contact.infoNote}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
