import { useEffect, useState } from "react";
import { Check, MessageCircle, Minus, Plus } from "lucide-react";
import { contactInfo, type Tour } from "../data/tours";
import { siteText } from "../data/siteText";
import { useLanguage } from "../i18n";

/** "30 €" -> 30. Prices such as "130 € / 80 €" are not one number: they are shown as written. */
const singlePrice = (value: string) => {
  const match = value.trim().match(/^(\d+(?:[.,]\d+)?)\s*€$/);
  return match ? Number.parseFloat(match[1].replace(",", ".")) : null;
};

/** Package + date + people -> one WhatsApp message with everything the team needs to answer. */
export default function BookingBox({ tour }: { tour: Tour }) {
  const { language, t } = useLanguage();
  const ui = siteText[language].booking;
  const [option, setOption] = useState(0);
  const [type, setType] = useState<"group" | "private">("group");
  const [people, setPeople] = useState(2);
  const [date, setDate] = useState("");
  const [today, setToday] = useState<string>();

  // Set after load so the prebuilt page and the browser agree.
  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const pack = tour.options?.[option];
  const price = (key: "group" | "private") =>
    key === "group" ? (pack?.groupPrice ?? tour.groupPrice) : (pack?.privatePrice ?? tour.privatePrice);
  // Half day / full day tours: the two prices are not group/private, so nothing is multiplied.
  const customLabels = Boolean(tour.groupPriceLabel || tour.privatePriceLabel);
  const labels = {
    group: tour.groupPriceLabel ?? t.detail.group,
    private: tour.privatePriceLabel ?? t.detail.private,
  };
  const hints = {
    group: customLabels ? "" : t.detail.perPerson,
    private: customLabels ? "" : t.detail.forTwo,
  };

  const amount = singlePrice(price(type));
  const total =
    amount === null
      ? null
      : customLabels
        ? `${amount} €`
        : type === "group"
          ? `${amount * people} €`
          : people <= 2
            ? `${amount} €`
            : null;
  const totalText = total ?? (type === "private" && people > 2 && !customLabels ? ui.totalPrivate(people) : ui.onRequest);

  const message = ui.message({
    tour: tour.name,
    pack: pack?.title,
    type: labels[type],
    date: date ? date.split("-").reverse().join("/") : ui.flexible,
    people,
    price: total ?? undefined,
  });
  const href = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div id="book" className="scroll-mt-24 rounded-2xl border border-sand-200 bg-white p-5 shadow-lg shadow-sand-900/5 sm:p-6">
      <h2 className="font-display text-2xl font-bold text-sand-900">{ui.title}</h2>

      {tour.options && (
        <div className="mt-4">
          <label htmlFor="booking-package" className="mb-1.5 block text-sm font-medium text-sand-700">
            {ui.choosePackage}
          </label>
          <select
            id="booking-package"
            value={option}
            onChange={(event) => setOption(Number(event.target.value))}
            className="w-full rounded-xl border border-sand-300 bg-white px-3 py-3 text-base text-sand-900 focus:border-terracotta-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500/40"
          >
            {tour.options.map((item, index) => (
              <option key={`${item.title}-${index}`} value={index}>
                {item.groupPrice} · {item.title}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label={t.detail.pricing}>
        {(["group", "private"] as const).map((key) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={type === key}
            onClick={() => setType(key)}
            className={`rounded-xl border-2 p-3 text-start transition-colors ${
              type === key ? "border-terracotta-500 bg-terracotta-50" : "border-sand-200 bg-white hover:border-sand-300"
            }`}
          >
            <span className="block text-sm font-semibold text-sand-700">{labels[key]}</span>
            <span className="mt-0.5 block text-xl font-bold text-sand-900" dir="ltr">{price(key)}</span>
            {hints[key] && <span className="block text-xs text-sand-600">{hints[key]}</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor="booking-date" className="mb-1.5 block text-sm font-medium text-sand-700">{ui.date}</label>
          <input
            id="booking-date"
            type="date"
            min={today}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="h-12 w-full min-w-0 rounded-xl border border-sand-300 bg-white px-3 text-base text-sand-900 focus:border-terracotta-400 focus:outline-none focus:ring-2 focus:ring-terracotta-500/40"
          />
        </div>
        <div>
          <span className="mb-1.5 block text-sm font-medium text-sand-700">{ui.travellers}</span>
          <div className="flex h-12 items-center justify-between rounded-xl border border-sand-300 px-1">
            <button
              type="button"
              aria-label={`${ui.travellers} -1`}
              onClick={() => setPeople((n) => Math.max(1, n - 1))}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-sand-700 hover:bg-sand-100"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-base font-semibold text-sand-900" aria-live="polite">{people}</span>
            <button
              type="button"
              aria-label={`${ui.travellers} +1`}
              onClick={() => setPeople((n) => Math.min(50, n + 1))}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-sand-700 hover:bg-sand-100"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-sand-200 pt-4">
        <span className="text-sm text-sand-600">{ui.total}</span>
        <span className={total ? "text-2xl font-bold text-sand-900" : "text-end text-sm font-semibold text-sand-800"}>
          {totalText}
        </span>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#128C4A] px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0f773f]"
      >
        <MessageCircle className="h-5 w-5" />
        {ui.button}
      </a>

      <ul className="mt-4 space-y-2">
        {ui.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-sm text-sand-700">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-600" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}
