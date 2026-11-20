import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import TourDetailPage from "./pages/TourDetailPage";
import ElevenDayTourPage from "./pages/ElevenDayTourPage";
import FesDesertMarrakechTourPage from "./pages/FesDesertMarrakechTourPage";
import { LanguageProvider, useLanguage } from "./i18n";
import { getLocalizedTours } from "./data/tours";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function AppShell() {
  const { dir } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    window.dataLayer?.push({
      event: "page_view",
      page_path: `${location.pathname}${location.search}${location.hash}`,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [location.pathname, location.search, location.hash]);

  return (
    <div className="min-h-screen bg-sand-50" dir={dir}>
      <ScrollToTop />
      <Navbar />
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

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "tours/ultimate-11-day-moroccan-discovery",
        element: <ElevenDayTourPage />,
      },
      {
        path: "tours/fes-desert-marrakech-10-nights",
        element: <FesDesertMarrakechTourPage />,
      },
      {
        path: "tours/casablanca-morocco-journey",
        element: <FesDesertMarrakechTourPage tourId="casablanca-morocco-journey" />,
      },
      {
        path: "tours/:tourId",
        element: <TourDetailPage />,
        getStaticPaths: () =>
          getLocalizedTours().map((tour) => `tours/${tour.id}`),
      },
    ],
  },
];
