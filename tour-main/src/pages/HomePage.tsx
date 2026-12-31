import PageHead from "../components/PageHead";
import Hero from "../components/Hero";
import About from "../components/About";
import Tours from "../components/Tours";
import HomeGuides from "../components/HomeGuides";
import FAQ from "../components/FAQ";
import HammamExperience from "../components/HammamExperience";
import Contact from "../components/Contact";
import { useLanguage } from "../i18n";
import MobileBookBar from "../components/MobileBookBar";
import { contactInfo, getLocalizedTours } from "../data/tours";
import { siteText } from "../data/siteText";
import { PROFILES, SITE_URL, absoluteUrl } from "../lang";

export default function HomePage() {
  const { language } = useLanguage();
  const canonicalUrl = absoluteUrl("/", language);
  const pageTitle = siteText[language].metaTitle;
  const pageDescription = siteText[language].metaDescription;
  const socialImage = `${SITE_URL}/images/social-share.jpg`;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // TravelAgency is a kind of LocalBusiness: gives Google and AI assistants the address,
        // languages and the list of tours as one clear "entity".
        "@type": ["TravelAgency", "Organization"],
        "@id": "https://one-land-many-stories-trip.com/#organization",
        name: "One Land, Many Stories trip",
        alternateName: "One Land Many Stories",
        description:
          "Local tour operator based in Marrakech, Morocco, offering private and small-group day trips from Marrakech, Sahara desert trips and multi-day Morocco tours.",
        url: `${SITE_URL}/`,
        logo: "https://one-land-many-stories-trip.com/logo.png",
        image: "https://one-land-many-stories-trip.com/images/agafay-desert-6.webp",
        telephone: "+212667855132",
        email: "onelandmanystoriestrip@gmail.com",
        priceRange: "€€",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Derb Tizougarine, rue Dar El Bacha",
          addressLocality: "Marrakech",
          postalCode: "40030",
          addressRegion: "Marrakech-Safi",
          addressCountry: "MA",
        },
        areaServed: { "@type": "Country", name: "Morocco" },
        knowsLanguage: ["en", "fr", "es", "it", "ar"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tours from Marrakech",
          itemListElement: getLocalizedTours(language).map((tour) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "TouristTrip",
              name: tour.name,
              url: absoluteUrl(`/tours/${tour.id}`, language),
            },
          })),
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+212667855132",
          email: "onelandmanystoriestrip@gmail.com",
          contactType: "customer service",
        },
        sameAs: [
          "https://facebook.com/profile.php?id=61593375271673",
          PROFILES.tripadvisor,
          PROFILES.googleMaps,
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://one-land-many-stories-trip.com/#website",
        name: "One Land, Many Stories trip",
        url: `${SITE_URL}/`,
        publisher: { "@id": "https://one-land-many-stories-trip.com/#organization" },
      },
    ],
  };

  // Questions shown in the FAQ block of this page.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteText[language].faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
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
        <meta property="og:image" content={socialImage} />
        <meta property="og:url" content={canonicalUrl} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={socialImage} />

        {/* JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </PageHead>

      <main>
        <Hero />
        <About />
        <Tours />
        <HomeGuides />
        <FAQ />
        <HammamExperience showGuideLink />
        <Contact />
      </main>
      <MobileBookBar href={`https://wa.me/${contactInfo.whatsapp}`} />
    </>
  );
}
