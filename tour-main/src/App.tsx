import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Head, type RouteRecord } from "vite-react-ssg";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import { LanguageProvider, useLanguage } from "./i18n";
import { LANGUAGES, PREFIXED_LANGUAGES, absoluteUrl, localizePath, stripLanguage, type LanguageCode } from "./lang";
import { siteText } from "./data/siteText";
import { getLocalizedTours } from "./data/tours";
import { blogSlugs } from "./data/blogCards";
import { LEAD_EVENT, THANK_YOU_PATH, isWhatsAppHref, type LeadSource } from "./lead";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const OG_LOCALE: Record<LanguageCode, string> = { en: "en_US", fr: "fr_FR", es: "es_ES", it: "it_IT", ar: "ar_MA" };

/** Offers the visitor's own language once. Never redirects: Google advises against automatic redirects. */
function LanguageSuggestion() {
  const { language, setLanguage } = useLanguage();
  const [suggested, setSuggested] = useState<LanguageCode | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("language-suggestion-closed")) return;
    } catch {
      return;
    }
    const wanted = navigator.language?.slice(0, 2) as LanguageCode;
    setSuggested(language === "en" && wanted !== "en" && LANGUAGES.includes(wanted) ? wanted : null);
  }, [language]);

  if (!suggested) return null;
  const close = () => {
    setSuggested(null);
    try {
      sessionStorage.setItem("language-suggestion-closed", "1");
    } catch {
      /* storage blocked */
    }
  };
  return (
    <div
      lang={suggested}
      dir={suggested === "ar" ? "rtl" : "ltr"}
      className="fixed inset-x-4 top-20 z-40 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-sand-200 bg-white p-2 ps-4 shadow-xl"
    >
      <button
        type="button"
        onClick={() => {
          close();
          setLanguage(suggested);
        }}
        className="py-2 text-start text-base font-semibold text-terracotta-600 underline underline-offset-4"
      >
        {siteText[suggested].suggest}
      </button>
      <button type="button" onClick={close} aria-label="✕" className="h-11 w-11 flex-shrink-0 rounded-xl text-lg text-sand-600 hover:bg-sand-100">
        ✕
      </button>
    </div>
  );
}

function AppShell() {
  const { dir, language, path } = useLanguage();
  const location = useLocation();
  const basePath = stripLanguage(location.pathname);

  useEffect(() => {
    window.dataLayer?.push({
      event: "page_view",
      page_path: `${location.pathname}${location.search}${location.hash}`,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [location.pathname, location.search, location.hash]);

  const navigate = useNavigate();
  const onThankYouPage = basePath === THANK_YOU_PATH;
  const indexable = !onThankYouPage && basePath !== "/404";

  // Any WhatsApp link on the site (tour cards, navbar, blog...) opens
  // WhatsApp in a new tab, and this tab moves to the thank-you page.
  useEffect(() => {
    if (onThankYouPage) return;
    let timer: number | undefined;
    const goThankYou = (source: LeadSource) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => navigate(`${path(THANK_YOU_PATH)}?source=${source}`), 250);
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const anchor = event
        .composedPath()
        .find((el): el is HTMLAnchorElement => el instanceof HTMLAnchorElement);
      if (!anchor || !isWhatsAppHref(anchor.getAttribute("href"))) return;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      goThankYou("whatsapp");
    };
    const onLead = (event: Event) => goThankYou((event as CustomEvent<LeadSource>).detail);
    document.addEventListener("click", onClick, true);
    window.addEventListener(LEAD_EVENT, onLead);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(LEAD_EVENT, onLead);
    };
  }, [navigate, onThankYouPage, path]);

  return (
    <div className="min-h-screen bg-sand-50" dir={dir}>
      <Head>
        <html lang={language} dir={dir} />
        <meta property="og:locale" content={OG_LOCALE[language]} />
        {indexable && LANGUAGES.map((code) => (
          <link key={code} rel="alternate" hrefLang={code} href={absoluteUrl(basePath, code)} />
        ))}
        {indexable && <link rel="alternate" hrefLang="x-default" href={absoluteUrl(basePath, "en")} />}
      </Head>
      <ScrollToTop />
      <Navbar />
      <LanguageSuggestion />
      <Outlet />
      <Footer />
    </div>
  );
}

function RootLayout() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

/** Every page of the site, used once per language. */
const pageRoutes = (): RouteRecord[] => [
  { index: true, element: <HomePage /> },
  // Tour pages are split into their own files so the home page loads less JavaScript.
  {
    path: "tours/ultimate-11-day-moroccan-discovery",
    lazy: async () => {
      const { default: Page } = await import("./pages/ElevenDayTourPage");
      return { Component: Page };
    },
  },
  {
    path: "tours/fes-desert-marrakech-10-nights",
    lazy: async () => {
      const { default: Page } = await import("./pages/FesDesertMarrakechTourPage");
      return { Component: () => <Page /> };
    },
  },
  {
    path: "tours/casablanca-morocco-journey",
    lazy: async () => {
      const { default: Page } = await import("./pages/FesDesertMarrakechTourPage");
      return { Component: () => <Page tourId="casablanca-morocco-journey" /> };
    },
  },
  {
    path: "tours/:tourId",
    lazy: async () => {
      const { default: Page } = await import("./pages/TourDetailPage");
      return { Component: Page };
    },
    getStaticPaths: () =>
      getLocalizedTours().map((tour) => `tours/${tour.id}`),
  },
  {
    path: "hammam",
    lazy: async () => {
      const { default: Page } = await import("./pages/HammamPage");
      return { Component: Page };
    },
  },
  // Ads conversion page, reached after WhatsApp clicks and form sends.
  {
    path: "thank-you",
    lazy: async () => {
      const { default: Page } = await import("./pages/ThankYouPage");
      return { Component: Page };
    },
  },
  // Travel guides (blog)
  {
    path: "blog",
    lazy: async () => {
      const { default: Page } = await import("./pages/BlogIndexPage");
      return { Component: Page };
    },
  },
  {
    path: "blog/:slug",
    lazy: async () => {
      const { default: Page } = await import("./pages/BlogPostPage");
      return { Component: Page };
    },
    getStaticPaths: () => blogSlugs.map((slug) => `blog/${slug}`),
  },
];

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      ...pageRoutes(),
      { path: "404", element: <NotFoundPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  // Same pages under /fr, /es, /it and /ar.
  ...PREFIXED_LANGUAGES.map((code): RouteRecord => ({
    path: localizePath("/", code),
    element: <RootLayout />,
    children: [...pageRoutes(), { path: "*", element: <NotFoundPage /> }],
  })),
];
