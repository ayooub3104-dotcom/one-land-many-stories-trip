import type { LanguageCode } from "../i18n";
import { blogPosts, type BlogPost, type BlogTranslation } from "./blog";
import fr from "./blog.fr";
import es from "./blog.es";
import it from "./blog.it";
import ar from "./blog.ar";

const translations: Partial<Record<LanguageCode, Record<string, BlogTranslation>>> = { fr, es, it, ar };

/** The post in the visitor's language (falls back to English). */
export function localizePost(post: BlogPost, language: LanguageCode): BlogPost {
  const tr = translations[language]?.[post.slug];
  return tr ? { ...post, ...tr } : post;
}

export const localizedPosts = (language: LanguageCode) => blogPosts.map((post) => localizePost(post, language));

type BlogUi = {
  eyebrow: string;
  heading: string;
  lead: string;
  minRead: string;
  home: string;
  blog: string;
  toursTitle: string;
  ask: string;
  call: string;
  faqTitle: string;
  more: string;
  locale: string;
};

export const blogUi: Record<LanguageCode, BlogUi> = {
  en: {
    eyebrow: "Travel guides",
    heading: "Plan your trip to Morocco",
    lead: "Honest advice from our local team in Marrakech: how far things are, how many days you need and what to expect.",
    minRead: "min read",
    home: "Home",
    blog: "Blog",
    toursTitle: "Tours mentioned in this guide",
    ask: "Ask us on WhatsApp",
    call: "Or call us:",
    faqTitle: "Frequently asked questions",
    more: "More travel guides",
    locale: "en-GB",
  },
  fr: {
    eyebrow: "Guides de voyage",
    heading: "Préparez votre voyage au Maroc",
    lead: "Des conseils honnêtes de notre équipe locale à Marrakech : distances, nombre de jours nécessaires et à quoi vous attendre.",
    minRead: "min de lecture",
    home: "Accueil",
    blog: "Blog",
    toursTitle: "Les circuits cités dans ce guide",
    ask: "Écrivez-nous sur WhatsApp",
    call: "Ou appelez-nous :",
    faqTitle: "Questions fréquentes",
    more: "Autres guides de voyage",
    locale: "fr-FR",
  },
  es: {
    eyebrow: "Guías de viaje",
    heading: "Planifica tu viaje a Marruecos",
    lead: "Consejos sinceros de nuestro equipo local en Marrakech: distancias, cuántos días necesitas y qué esperar.",
    minRead: "min de lectura",
    home: "Inicio",
    blog: "Blog",
    toursTitle: "Tours mencionados en esta guía",
    ask: "Escríbenos por WhatsApp",
    call: "O llámanos:",
    faqTitle: "Preguntas frecuentes",
    more: "Más guías de viaje",
    locale: "es-ES",
  },
  it: {
    eyebrow: "Guide di viaggio",
    heading: "Organizza il tuo viaggio in Marocco",
    lead: "Consigli sinceri dal nostro team locale a Marrakech: distanze, quanti giorni servono e cosa aspettarsi.",
    minRead: "min di lettura",
    home: "Home",
    blog: "Blog",
    toursTitle: "I tour citati in questa guida",
    ask: "Scrivici su WhatsApp",
    call: "Oppure chiamaci:",
    faqTitle: "Domande frequenti",
    more: "Altre guide di viaggio",
    locale: "it-IT",
  },
  ar: {
    eyebrow: "دلائل السفر",
    heading: "خطط لرحلتك إلى المغرب",
    lead: "نصائح صادقة من فريقنا المحلي في مراكش: المسافات، وعدد الأيام التي تحتاجها، وما يمكنك توقعه.",
    minRead: "دقائق قراءة",
    home: "الرئيسية",
    blog: "المدونة",
    toursTitle: "الرحلات المذكورة في هذا الدليل",
    ask: "راسلنا عبر واتساب",
    call: "أو اتصل بنا:",
    faqTitle: "أسئلة شائعة",
    more: "دلائل سفر أخرى",
    locale: "ar-MA",
  },
};
