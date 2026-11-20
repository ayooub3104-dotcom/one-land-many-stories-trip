import { useParams, Navigate } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { Clock, CheckCircle2, Users, User, Calendar, MessageCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { getLocalizedCategory, getLocalizedTours, contactInfo, getTourWhatsAppLink } from "../data/tours";
import { useLanguage } from "../i18n";
import ImageCarousel from "../components/ImageCarousel";

// Map tour IDs to their local image galleries
const TOUR_IMAGES: Record<string, string[]> = {
  "agafay-desert": [
    "/Agafay Desert 6.jpeg",
    "/Agafay Desert 5.jpeg",
    "/Agafay Desert 4.jpeg",
    "/Agafay Desert 3.jpeg",
    "/Agafay Desert 2.jpeg",
    "/Agafay Desert 1.jpeg",
  ],
  palmeraie: [
    "/Palmeraie 1.jpeg",
    "/Palmeraie 2.jpeg",
    "/Palmeraie 3.jpeg",
    "/Palmeraie 4.jpeg",
    "/Palmeraie 5.jpeg",
  ],
  "hot-air-balloon": [
    "https://images.pexels.com/photos/38540299/pexels-photo-38540299.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/38540299/pexels-photo-38540299.jpeg?auto=compress&cs=tinysrgb&w=1920",
  ],
  "ouzoud-waterfalls": [
    "https://images.pexels.com/photos/38277704/pexels-photo-38277704.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/38277704/pexels-photo-38277704.jpeg?auto=compress&cs=tinysrgb&w=1920",
  ],
  "ourika-valley": [
    "https://images.pexels.com/photos/28200419/pexels-photo-28200419.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  essaouira: [
    "/essaouira 1.jpg",
    "/essaouira 2.webp",
    "/Essaouira 3.webp",
    "/Essaouira 6.webp",
    "/essaouira 4.jpg",
  ],
  "ouarzazate-ait-ben-haddou": [
    "/Ouarzazate & Aït Ben Haddou 1.jpg",
    "/Ouarzazate & Aït Ben Haddou 2.jpg",
    "/Ouarzazate & Aït Ben Haddou 3.jpeg",
    "/Ouarzazate & Aït Ben Haddou 4.jpg",
    "/Ouarzazate & Aït Ben Haddou 5.avif",
  ],
  imlil: [
    "/Imlil (Atlas Mountains) 1.webp",
    "/Imlil (Atlas Mountains) 2.jpg",
    "/Imlil (Atlas Mountains) 3.jpg",
    "/Imlil (Atlas Mountains) 4.jpg",
    "/Imlil (Atlas Mountains) 5.jpg",
  ],
  "cooking-class": [
    "https://images.pexels.com/photos/2287528/pexels-photo-2287528.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "chez-ali": [
    "/Chez Ali Dinner Show 1.jpg",
    "/Chez Ali Dinner Show 2.jpg",
    "/Chez Ali Dinner Show 3.jpg",
    "/Chez Ali Dinner Show 4.jpg",
    "/Chez Ali Dinner Show 5.jpg",
    "/Chez Ali Dinner Show 6.jpg",
  ],
  "desert-chegaga": [
    "/Desert Chegaga 1.jpg",
    "/Desert Chegaga 2.jpg",
    "/Desert Chegaga 3.jpg",
    "/Desert Chegaga 4.jpg",
    "/Desert Chegaga 5.jpg",
  ],
  "desert-merzouga": [
    "/Desert Merzouga 1.jpg",
    "/Desert Merzouga 2.jpeg",
    "/Desert Merzouga 3.webp",
    "/Desert Merzouga 4.jpg",
    "/Desert Merzouga 5.webp",
    "/Desert Merzouga 6.jpg",
  ],
  "private-local-guide-marrakech": ["/local-guide.jpg"],
};

export default function TourDetailPage() {
  const { tourId } = useParams<{ tourId: string }>();
  const { t, language } = useLanguage();
  const localizedTours = getLocalizedTours(language);
  const tour = localizedTours.find((t) => t.id === tourId);

  if (!tour) {
    return <Navigate to="/" />;
  }

  const getRange = (key: "group" | "private") => {
    if (!tour.options?.length) {
      return key === "group" ? tour.groupPrice : tour.privatePrice;
    }

    const values = tour.options
      .map((option) => (key === "group" ? option.groupPrice : option.privatePrice))
      .map((value) => parseFloat(value.replace(/[^0-9.]/g, "")))
      .filter((value) => isFinite(value));

    if (!values.length) {
      return key === "group" ? tour.groupPrice : tour.privatePrice;
    }

    const min = Math.min(...values);
    const max = Math.max(...values);
    const currency = tour.currency ?? "€";
    return `${min} ${currency} – ${max} ${currency}`;
  };

  const whatsappLink = getTourWhatsAppLink(tour);

  const carouselImages = TOUR_IMAGES[tour.id] || [tour.image];
  const mainImage = carouselImages[0] || tour.image;

  // SEO: Generate title and description
  const pageTitle = `${tour.name} | Marrakech Tours & Excursions`;
  const pageDescription = tour.shortDescription || tour.description.substring(0, 160);
  const canonicalUrl = `https://one-land-many-stories-trip.com/tours/${tour.id}`;

  // JSON-LD Schema for TouristTrip
  const tourSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.name,
    description: tour.description,
    image: mainImage,
    duration: tour.duration,
    url: canonicalUrl,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: Number.parseFloat(tour.groupPrice),
      availability: "https://schema.org/PreOrder",
    },
    provider: {
      "@type": "TravelAgency",
      name: "One Land, Many Stories trip",
      url: "https://one-land-many-stories-trip.com",
    },
  };

  // Breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://one-land-many-stories-trip.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tours",
        item: "https://one-land-many-stories-trip.com/#tours",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tour.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={mainImage} />
        <meta property="og:url" content={canonicalUrl} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={mainImage} />

        {/* JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(tourSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Head>

      <div className="min-h-screen bg-white">
        {/* Breadcrumb */}
        <div className="bg-sand-50 border-b border-sand-200">
          <div className="container-px mx-auto max-w-6xl py-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-terracotta-600 hover:text-terracotta-700 font-medium">
                Home
              </Link>
              <span className="text-sand-400">/</span>
              <Link to="/#tours" className="text-terracotta-600 hover:text-terracotta-700 font-medium">
                {t.tours?.heading || "Tours"}
              </Link>
              <span className="text-sand-400">/</span>
              <span className="text-sand-600 font-medium">{tour.name}</span>
            </div>
          </div>
        </div>

        {/* Back button */}
        <div className="container-px mx-auto max-w-6xl pt-6">
          <Link
            to="/#tours"
            className="inline-flex items-center gap-2 text-terracotta-600 hover:text-terracotta-700 font-medium mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Tours
          </Link>
        </div>

        {/* Hero image section */}
        <div className="relative h-96 overflow-hidden bg-sand-200 border-b border-sand-200">
          <ImageCarousel images={carouselImages} alt={tour.name} className="h-full w-full">
            <div className="absolute inset-0 bg-gradient-to-t from-sand-900/70 via-sand-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 z-30 p-8">
              <div className="container-px mx-auto max-w-6xl">
                <span className="mb-3 inline-block rounded-full bg-terracotta-500 px-3 py-1.5 text-xs font-semibold text-white">
                  {getLocalizedCategory(tour.category, language)}
                </span>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
                  {tour.name}
                </h1>
              </div>
            </div>
          </ImageCarousel>
        </div>

        {/* Content section */}
        <div className="container-px mx-auto max-w-6xl py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-10">
                <p className="text-lg text-sand-700 leading-relaxed">{tour.description}</p>
              </div>

              {/* Key details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4 border border-sand-200">
                  <Clock className="h-5 w-5 text-terracotta-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-sand-500 font-semibold uppercase">{t.detail?.pickup || "Pickup"}</p>
                    <p className="text-sm font-semibold text-sand-900 mt-1">{tour.pickUpTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4 border border-sand-200">
                  <Calendar className="h-5 w-5 text-terracotta-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-sand-500 font-semibold uppercase">{t.tours?.details || "Duration"}</p>
                    <p className="text-sm font-semibold text-sand-900 mt-1">{tour.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4 border border-sand-200">
                  <CheckCircle2 className="h-5 w-5 text-terracotta-500 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-sand-500 font-semibold uppercase">{t.detail?.package || "Includes"}</p>
                    <p className="text-sm font-semibold text-sand-900 mt-1">{tour.inclusions}</p>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-10">
                <h2 className="font-display text-2xl font-bold text-sand-900 mb-4">
                  Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tour.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-teal-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-sand-700">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tour options */}
              {tour.options && (
                <div className="mb-10">
                  <h2 className="font-display text-2xl font-bold text-sand-900 mb-4">
                    {t.detail?.availablePackages || "Available Packages"}
                  </h2>
                  <div className="space-y-3">
                    {tour.options.map((option, index) => (
                      <div
                        key={`${tour.id}-${option.title}-${index}`}
                        className="rounded-xl border border-sand-200 bg-sand-50 p-5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                          <div className="flex-1">
                            <p className="text-xs font-bold uppercase tracking-widest text-sand-500 mb-1">
                              {t.detail?.package || "Package"} {index + 1}
                            </p>
                            <h3 className="text-sm font-semibold text-sand-900">{option.title}</h3>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 whitespace-nowrap">
                            <Clock className="h-3.5 w-3.5" />
                            {option.pickUpTime}
                          </span>
                        </div>

                        <p className="text-xs text-sand-600 mb-3">{option.inclusions}</p>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          <div className="rounded-lg bg-white px-3 py-2 border border-sand-200">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-sand-500">
                              {t.detail?.group || "Group"}
                            </p>
                            <p className="text-sm font-bold text-sand-900 mt-1">{option.groupPrice}</p>
                          </div>
                          <div className="rounded-lg bg-white px-3 py-2 border border-sand-200">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-sand-500">
                              {t.detail?.private || "Private"}
                            </p>
                            <p className="text-sm font-bold text-sand-900 mt-1">{option.privatePrice}</p>
                          </div>
                          <div className="rounded-lg bg-white px-3 py-2 border border-sand-200 sm:col-span-1">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-sand-500">
                              {t.detail?.pickup || "Pickup"}
                            </p>
                            <p className="text-sm font-bold text-sand-900 mt-1">{option.pickUpTime}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Pricing card */}
                <div className="bg-gradient-to-br from-sand-50 to-sand-100 rounded-2xl p-6 border border-sand-200">
                  <h2 className="font-display text-xl font-bold text-sand-900 mb-4">
                    {t.detail?.pricing || "Pricing"}
                  </h2>

                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4 border border-sand-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="h-5 w-5 text-sand-600" />
                        <p className="text-sm font-semibold text-sand-700">
                          {tour.groupPriceLabel ?? t.detail?.groupPrice ?? "Group Price"}
                        </p>
                      </div>
                      {!tour.groupPriceLabel && (
                        <p className="text-xs text-sand-500 mb-2">
                          {t.detail?.perPerson || "Per person"}
                        </p>
                      )}
                      <p className="font-display text-2xl font-bold text-sand-900">
                        {tour.options ? getRange("group") : tour.groupPrice}
                      </p>
                    </div>

                    <div className="bg-terracotta-50 rounded-xl p-4 border border-terracotta-200">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="h-5 w-5 text-terracotta-600" />
                        <p className="text-sm font-semibold text-terracotta-700">
                          {tour.privatePriceLabel ?? t.detail?.privatePrice ?? "Private Price"}
                        </p>
                      </div>
                      {!tour.privatePriceLabel && (
                        <p className="text-xs text-terracotta-600 mb-2">
                          {t.detail?.forTwo || "For 2 people"}
                        </p>
                      )}
                      <p className="font-display text-2xl font-bold text-terracotta-700">
                        {tour.options ? getRange("private") : tour.privatePrice}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA button */}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" />
                  {t.detail?.bookWhatsApp || "Book via WhatsApp"}
                </a>

                {/* Contact info */}
                <div className="bg-sand-50 rounded-xl p-4 border border-sand-200">
                  <h3 className="font-semibold text-sand-900 text-sm mb-3">
                    {t.contact?.getInTouch || "Get in Touch"}
                  </h3>
                  <div className="space-y-2 text-sm text-sand-700">
                    <p>
                      <span className="font-semibold">Phone:</span> {contactInfo.phone}
                    </p>
                    <p>
                      <span className="font-semibold">Email:</span> {contactInfo.email}
                    </p>
                    <p>
                      <span className="font-semibold">Address:</span> {contactInfo.address}
                    </p>
                  </div>
                </div>

                {/* Related tours */}
                <div className="bg-sand-50 rounded-xl p-4 border border-sand-200">
                  <h3 className="font-semibold text-sand-900 text-sm mb-3">
                    Explore More Tours
                  </h3>
                  <Link to="/#tours" className="text-terracotta-600 hover:text-terracotta-700 text-sm font-medium">
                    View all tours →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
