import { useEffect, useRef } from "react";
import { Head } from "vite-react-ssg";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, MessageCircle, Home, BookOpen } from "lucide-react";
import { contactInfo } from "../data/tours";
import { useLanguage, type LanguageCode } from "../i18n";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type ThankYouText = {
  eyebrow: string;
  title: string;
  whatsapp: string;
  form: string;
  other: string;
  stepsTitle: string;
  steps: [string, string, string];
  notOpened: string;
  openWhatsApp: string;
  home: string;
  guides: string;
};

const text: Record<LanguageCode, ThankYouText> = {
  en: {
    eyebrow: "Request received",
    title: "Thank you!",
    whatsapp:
      "WhatsApp has opened in a new tab. Send us your message there and our local team in Marrakech will reply as soon as possible.",
    form: "Your booking details are ready in WhatsApp. Just press send so our team receives them, and we will confirm availability and the final price.",
    other: "Our local team in Marrakech will get back to you as soon as possible.",
    stepsTitle: "What happens next",
    steps: [
      "Send the message in WhatsApp",
      "We confirm availability and the final price",
      "You enjoy Morocco with a local team",
    ],
    notOpened: "WhatsApp did not open?",
    openWhatsApp: "Open WhatsApp",
    home: "Back to home",
    guides: "Read our travel guides",
  },
  fr: {
    eyebrow: "Demande reçue",
    title: "Merci !",
    whatsapp:
      "WhatsApp s'est ouvert dans un nouvel onglet. Envoyez-nous votre message et notre équipe locale à Marrakech vous répondra dès que possible.",
    form: "Les détails de votre réservation sont prêts dans WhatsApp. Appuyez simplement sur envoyer et nous confirmerons la disponibilité et le prix final.",
    other: "Notre équipe locale à Marrakech vous répondra dès que possible.",
    stepsTitle: "Et maintenant ?",
    steps: [
      "Envoyez le message sur WhatsApp",
      "Nous confirmons la disponibilité et le prix final",
      "Vous profitez du Maroc avec une équipe locale",
    ],
    notOpened: "WhatsApp ne s'est pas ouvert ?",
    openWhatsApp: "Ouvrir WhatsApp",
    home: "Retour à l'accueil",
    guides: "Lire nos guides de voyage",
  },
  es: {
    eyebrow: "Solicitud recibida",
    title: "¡Gracias!",
    whatsapp:
      "WhatsApp se ha abierto en una nueva pestaña. Envíanos tu mensaje allí y nuestro equipo local en Marrakech te responderá lo antes posible.",
    form: "Los detalles de tu reserva ya están en WhatsApp. Solo pulsa enviar y confirmaremos la disponibilidad y el precio final.",
    other: "Nuestro equipo local en Marrakech te responderá lo antes posible.",
    stepsTitle: "Próximos pasos",
    steps: [
      "Envía el mensaje en WhatsApp",
      "Confirmamos la disponibilidad y el precio final",
      "Disfrutas de Marruecos con un equipo local",
    ],
    notOpened: "¿No se abrió WhatsApp?",
    openWhatsApp: "Abrir WhatsApp",
    home: "Volver al inicio",
    guides: "Leer nuestras guías de viaje",
  },
  it: {
    eyebrow: "Richiesta ricevuta",
    title: "Grazie!",
    whatsapp:
      "WhatsApp si è aperto in una nuova scheda. Inviaci lì il tuo messaggio e il nostro team locale a Marrakech ti risponderà il prima possibile.",
    form: "I dettagli della tua prenotazione sono pronti su WhatsApp. Premi invia e confermeremo disponibilità e prezzo finale.",
    other: "Il nostro team locale a Marrakech ti risponderà il prima possibile.",
    stepsTitle: "Cosa succede ora",
    steps: [
      "Invia il messaggio su WhatsApp",
      "Confermiamo disponibilità e prezzo finale",
      "Ti godi il Marocco con un team locale",
    ],
    notOpened: "WhatsApp non si è aperto?",
    openWhatsApp: "Apri WhatsApp",
    home: "Torna alla home",
    guides: "Leggi le nostre guide di viaggio",
  },
  ar: {
    eyebrow: "تم استلام طلبك",
    title: "شكراً لك!",
    whatsapp:
      "تم فتح واتساب في نافذة جديدة. أرسل لنا رسالتك هناك وسيرد عليك فريقنا المحلي في مراكش في أقرب وقت ممكن.",
    form: "تفاصيل حجزك جاهزة في واتساب. فقط اضغط على إرسال وسنؤكد لك التوفر والسعر النهائي.",
    other: "سيرد عليك فريقنا المحلي في مراكش في أقرب وقت ممكن.",
    stepsTitle: "الخطوات التالية",
    steps: [
      "أرسل الرسالة عبر واتساب",
      "نؤكد لك التوفر والسعر النهائي",
      "استمتع بالمغرب مع فريق محلي",
    ],
    notOpened: "لم يُفتح واتساب؟",
    openWhatsApp: "افتح واتساب",
    home: "العودة إلى الرئيسية",
    guides: "اقرأ أدلة السفر",
  },
};

export default function ThankYouPage() {
  const { language, dir, path } = useLanguage();
  const ui = text[language] ?? text.en;
  const [params] = useSearchParams();
  const source = params.get("source");
  const message =
    source === "whatsapp" ? ui.whatsapp : source === "form" || source === "hammam_form" ? ui.form : ui.other;

  // One conversion event per visit, for Google Tag Manager (Google Ads, GA4, Meta).
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    window.dataLayer?.push({ event: "generate_lead", lead_source: source || "direct" });
    // Google Ads conversion "Lead - WhatsApp + formulaire" (account 286-089-5700).
    // Only count real leads, not someone opening the page directly.
    if (source && typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { lead_source: source });
      window.gtag("event", "conversion", {
        send_to: "AW-18640470383/Ua3gCL6rwM4dEO-CvLhF",
        value: 1.0,
        currency: "MAD",
      });
    }
  }, [source]);

  return (
    <>
      <Head>
        <title>Thank you | One Land, Many Stories trip</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <main className="min-h-screen bg-sand-50 pt-28 pb-20" dir={dir}>
        <div className="container-px mx-auto max-w-2xl">
          <div className="rounded-3xl bg-white p-8 text-center card-shadow sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50">
              <CheckCircle2 className="h-9 w-9 text-teal-600" />
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-terracotta-600">
              {ui.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold text-sand-900 sm:text-5xl">{ui.title}</h1>
            <p className="mx-auto mt-4 max-w-lg text-lg text-sand-600">{message}</p>

            <div className="mt-10 text-start">
              <h2 className="font-display text-xl font-bold text-sand-900">{ui.stepsTitle}</h2>
              <ol className="mt-4 space-y-3">
                {ui.steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3 rounded-xl bg-sand-50 p-4">
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-terracotta-500 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-sand-800">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 rounded-2xl border border-sand-200 p-5">
              <p className="text-sm text-sand-600">{ui.notOpened}</p>
              <a
                href={`https://wa.me/${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-3 w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                {ui.openWhatsApp}
              </a>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={path("/")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sand-300 px-5 py-3 font-medium text-sand-800 hover:border-terracotta-400 hover:text-terracotta-600"
              >
                <Home className="h-4 w-4" />
                {ui.home}
              </Link>
              <Link
                to={path("/blog")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sand-300 px-5 py-3 font-medium text-sand-800 hover:border-terracotta-400 hover:text-terracotta-600"
              >
                <BookOpen className="h-4 w-4" />
                {ui.guides}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
