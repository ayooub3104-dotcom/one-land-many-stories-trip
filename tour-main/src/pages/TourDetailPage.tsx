import { useParams, Navigate } from "react-router-dom";
import PageHead from "../components/PageHead";
import { Clock, CheckCircle2, Calendar, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { getLocalizedCategory, getLocalizedTours, contactInfo } from "../data/tours";
import { useLanguage } from "../i18n";
import { buildTourFaq, tourFaqHeading } from "../data/tourFaq";
import type { Tour } from "../data/tours";
import ImageCarousel from "../components/ImageCarousel";
import BookingBox from "../components/BookingBox";
import MobileBookBar from "../components/MobileBookBar";
import RelatedTours from "../components/RelatedTours";
import { siteText } from "../data/siteText";
import { guideUi, tourGuides } from "../data/tourGuides";
import { localizedPosts } from "../data/blogI18n";
import { absoluteUrl } from "../lang";
import { seoDescription, seoTitle, toAbsoluteUrl } from "../seo";

// Map tour IDs to their local image galleries
const TOUR_IMAGES: Record<string, string[]> = {
  "agafay-desert": [
    "/images/agafay-desert-6.webp",
    "/images/agafay-desert-5.webp",
    "/images/agafay-desert-4.webp",
    "/images/agafay-desert-3.webp",
    "/images/agafay-desert-2.webp",
    "/images/agafay-desert-1.webp",
  ],
  palmeraie: [
    "/images/palmeraie-1.webp",
    "/images/palmeraie-2.webp",
    "/images/palmeraie-3.webp",
    "/images/palmeraie-4.webp",
    "/images/palmeraie-5.webp",
  ],
  "hot-air-balloon": [1, 2, 3, 4, 5].map((n) => `/images/hot-air-balloon-${n}.webp`),
  "ouzoud-waterfalls": [4, 5, 1, 2, 3].map((n) => `/images/ouzoud-waterfalls-${n}.webp`),
  "ourika-valley": [1, 3, 2, 5, 4].map((n) => `/images/ourika-valley-${n}.webp`),
  essaouira: [
    "/images/essaouira-1.webp",
    "/images/essaouira-2.webp",
    "/images/essaouira-3.webp",
    "/images/essaouira-6.webp",
    "/images/essaouira-4.webp",
  ],
  "ouarzazate-ait-ben-haddou": [
    "/images/ouarzazate-and-ait-ben-haddou-1.webp",
    "/images/ouarzazate-and-ait-ben-haddou-2.webp",
    "/images/ouarzazate-and-ait-ben-haddou-3.webp",
    "/images/ouarzazate-and-ait-ben-haddou-4.webp",
    "/images/ouarzazate-and-ait-ben-haddou-5.webp",
  ],
  imlil: [
    "/images/imlil-atlas-mountains-1.webp",
    "/images/imlil-atlas-mountains-2.webp",
    "/images/imlil-atlas-mountains-3.webp",
    "/images/imlil-atlas-mountains-4.webp",
    "/images/imlil-atlas-mountains-5.webp",
  ],
  "cooking-class": [
    "https://images.pexels.com/photos/2287528/pexels-photo-2287528.jpeg?auto=compress&cs=tinysrgb&w=1200",
  ],
  "chez-ali": [
    "/images/chez-ali-dinner-show-1.webp",
    "/images/chez-ali-dinner-show-2.webp",
    "/images/chez-ali-dinner-show-3.webp",
    "/images/chez-ali-dinner-show-4.webp",
    "/images/chez-ali-dinner-show-5.webp",
    "/images/chez-ali-dinner-show-6.webp",
  ],
  "desert-chegaga": [
    "/images/desert-chegaga-1.webp",
    "/images/desert-chegaga-2.webp",
    "/images/desert-chegaga-3.webp",
    "/images/desert-chegaga-4.webp",
    "/images/desert-chegaga-5.webp",
  ],
  "desert-merzouga": [
    "/images/desert-merzouga-1.webp",
    "/images/desert-merzouga-2.webp",
    "/images/desert-merzouga-3.webp",
    "/images/desert-merzouga-4.webp",
    "/images/desert-merzouga-5.webp",
    "/images/desert-merzouga-6.webp",
  ],
  "private-local-guide-marrakech": ["/images/local-guide.webp"],
};

export default function TourDetailPage() {
  const { tourId } = useParams<{ tourId: string }>();
  const { t, language, path } = useLanguage();
  const ui = siteText[language];
  const guide = tourId ? tourGuides[language][tourId] : undefined;
  const guideText = guideUi[language];
  const posts = localizedPosts(language).filter((post) => tourId && post.relatedTours.includes(tourId)).slice(0, 3);
  const localizedTours = getLocalizedTours(language);
  const tour = localizedTours.find((t) => t.id === tourId);

  if (!tour) {
    return <Navigate to={path("/")} replace />;
  }
  const currentTour = tour;

  const getRange = (key: "group" | "private", tour: Tour = currentTour) => {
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

  const carouselImages = TOUR_IMAGES[tour.id] || [tour.image];
  const mainImage = toAbsoluteUrl(carouselImages[0] || tour.image);

  // SEO: Generate title and description
  const pageTitle = seoTitle(tour.name, tour.id, language);
  const pageDescription = seoDescription(tour.shortDescription, tour.description);
  const canonicalUrl = absoluteUrl(`/tours/${tour.id}`, language);

  const lowestPrice = Math.min(
    ...[tour.groupPrice, ...(tour.options?.map((option) => option.groupPrice) ?? [])]
      .slice(tour.options?.length ? 1 : 0)
      .map((value) => Number.parseFloat(value.match(/\d+(?:\.\d+)?/)?.[0] ?? ""))
      .filter((value) => Number.isFinite(value)),
  );

  // FAQ: the schema says exactly what the page shows, in the same language.
  const priceInfo = (item: Tour, labels: typeof t) => ({
    group: item.options ? getRange("group", item) : item.groupPrice,
    private: item.options ? getRange("private", item) : item.privatePrice,
    groupLabel: item.groupPriceLabel ?? labels.detail?.groupPrice ?? "Group Price",
    privateLabel: item.privatePriceLabel ?? labels.detail?.privatePrice ?? "Private Price",
    perPerson: labels.detail?.perPerson || "Per person",
    forTwo: labels.detail?.forTwo || "For 2 people",
    customLabels: Boolean(item.groupPriceLabel || item.privatePriceLabel),
  });
  const faqItems = buildTourFaq(tour, language, priceInfo(tour, t));
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  // JSON-LD Schema for TouristTrip
  const tourSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.name,
    description: tour.description,
    image: mainImage,
    url: canonicalUrl,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      // Lowest price actually shown on the page (packages included).
      price: lowestPrice,
      availability: "https://schema.org/InStock",
    },
    provider: {
      "@type": "TravelAgency",
      "@id": "https://one-land-many-stories-trip.com/#organization",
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
        name: t.nav.home,
        item: absoluteUrl("/", language),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.nav.tours,
        item: absoluteUrl("/#tours", language),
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
      <PageHead>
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
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </PageHead>

      <main className="min-h-screen bg-white">
        {/* Back link, below the fixed menu */}
        <div className="container-px mx-auto max-w-6xl pb-3 pt-24 lg:pt-28">
          <Link
            to={path("/#tours")}
            className="inline-flex items-center gap-2 py-2 font-medium text-terracotta-600 transition-colors hover:text-terracotta-700"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {ui.backToTours}
          </Link>
        </div>

        {/* Hero image section */}
        <div className="relative h-[21rem] overflow-hidden sm:h-96 bg-sand-200 border-b border-sand-200">
          <ImageCarousel images={carouselImages} alt={tour.name} className="h-full w-full" priority>
            <div className="absolute inset-0 bg-gradient-to-t from-sand-900/70 via-sand-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 z-30 pb-10 pt-8 sm:pb-8">
              <div className="container-px mx-auto max-w-6xl">
                <span className="mb-3 inline-block rounded-full bg-terracotta-500 px-3 py-1.5 text-xs font-semibold text-white">
                  {getLocalizedCategory(tour.category, language)}
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
                  {tour.name}
                </h1>
              </div>
            </div>
          </ImageCarousel>
        </div>

        {/* Content section */}
        <div className="container-px mx-auto max-w-6xl py-8 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-10">
                {guide && (
                  <h2 className="mb-4 font-display text-2xl font-bold text-sand-900 sm:text-3xl">{guide.heading}</h2>
                )}
                <p className="text-lg text-sand-700 leading-relaxed">{tour.description}</p>
                {guide?.distance && (
                  <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
                    <div>
                      <dt className="text-sm text-sand-600">{guideText.distance}</dt>
                      <dd className="font-semibold text-sand-900">{guide.distance}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-sand-600">{guide.multiDay ? guideText.driveTotal : guideText.drive}</dt>
                      <dd className="font-semibold text-sand-900">{guide.drive}</dd>
                    </div>
                  </dl>
                )}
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
                    <p className="text-xs text-sand-500 font-semibold uppercase">{ui.duration}</p>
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
                  {ui.highlights}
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
                            <p className="text-xs font-bold uppercase tracking-widest text-sand-500">
                              {t.detail?.group || "Group"}
                            </p>
                            <p className="text-sm font-bold text-sand-900 mt-1">{option.groupPrice}</p>
                          </div>
                          <div className="rounded-lg bg-white px-3 py-2 border border-sand-200">
                            <p className="text-xs font-bold uppercase tracking-widest text-sand-500">
                              {t.detail?.private || "Private"}
                            </p>
                            <p className="text-sm font-bold text-sand-900 mt-1">{option.privatePrice}</p>
                          </div>
                          <div className="rounded-lg bg-white px-3 py-2 border border-sand-200 sm:col-span-1">
                            <p className="text-xs font-bold uppercase tracking-widest text-sand-500">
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

              {/* Practical guide */}
              {guide && (
                <>
                  <section className="mb-10">
                    <h2 className="mb-4 font-display text-2xl font-bold text-sand-900">{guide.multiDay ? guideText.planDays : guideText.plan}</h2>
                    <ol className="space-y-4">
                      {guide.plan.map((step, index) => (
                        <li key={step} className="flex gap-4">
                          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-terracotta-50 text-sm font-bold text-terracotta-600">
                            {index + 1}
                          </span>
                          <p className="pt-1 leading-relaxed text-sand-700">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </section>
                  <section className="mb-10">
                    <h2 className="mb-4 font-display text-2xl font-bold text-sand-900">{guideText.tips}</h2>
                    <ul className="list-disc space-y-3 ps-5 leading-relaxed text-sand-700 marker:text-terracotta-500">
                      {guide.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </section>
                </>
              )}

              {/* FAQ */}
              <section className="mb-10" aria-labelledby="tour-faq-title">
                <h2 id="tour-faq-title" className="font-display text-2xl font-bold text-sand-900 mb-4">
                  {tourFaqHeading(language)}
                </h2>
                <div className="space-y-3">
                  {faqItems.map((item) => (
                    <div key={item.question} className="rounded-xl border border-sand-200 bg-white p-5">
                      <h3 className="text-base font-semibold text-sand-900">{item.question}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-sand-700">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              {posts.length > 0 && (
                <section className="mb-10">
                  <h2 className="mb-4 font-display text-2xl font-bold text-sand-900">{guideText.guides}</h2>
                  <ul className="space-y-3">
                    {posts.map((post) => (
                      <li key={post.slug}>
                        <Link
                          to={path(`/blog/${post.slug}`)}
                          className="font-medium text-terracotta-600 underline decoration-terracotta-200 underline-offset-4 hover:decoration-terracotta-500"
                        >
                          {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <RelatedTours tourId={tour.id} />

              <address className="mt-10 rounded-xl border border-sand-200 bg-sand-50 p-5 text-sm not-italic leading-7 text-sand-700">
                <strong className="block text-base text-sand-900">{t.contact.getInTouch}</strong>
                <a href={`tel:${contactInfo.phoneRaw}`} className="block hover:text-terracotta-600" dir="ltr">{contactInfo.phone}</a>
                <a href={`mailto:${contactInfo.email}`} className="block break-all hover:text-terracotta-600">{contactInfo.email}</a>
                <span className="block">{contactInfo.address}</span>
              </address>
            </div>

            {/* Booking: first on phones, on the side on large screens */}
            <div className="order-first lg:order-none lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                <BookingBox tour={tour} />
              </div>
            </div>
          </div>
        </div>
        {Number.isFinite(lowestPrice) && (
          <MobileBookBar
            price={`${lowestPrice} €`}
            href="#book"
            label={tour.groupPriceLabel}
          />
        )}
      </main>
    </>
  );
}
