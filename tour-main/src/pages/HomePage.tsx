import { Head } from "vite-react-ssg";
import Hero from "../components/Hero";
import About from "../components/About";
import Tours from "../components/Tours";
import FAQ from "../components/FAQ";
import HammamExperience from "../components/HammamExperience";
import Contact from "../components/Contact";
import { useLanguage } from "../i18n";

export default function HomePage() {
  const { language } = useLanguage();

  const canonicalUrl = "https://one-land-many-stories-trip.com/";
  const pageTitle = "Authentic Marrakech Tours & Desert Trips | One Land";
  const pageDescription =
    "Explore Marrakech's finest adventures: desert trips, mountain hikes, coastal excursions, and cultural experiences. Book authentic tours with local guides.";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://one-land-many-stories-trip.com/#organization",
        name: "One Land, Many Stories trip",
        url: canonicalUrl,
        logo: "https://one-land-many-stories-trip.com/logo.png",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+212667855132",
          email: "onelandmanystoriestrip@gmail.com",
          contactType: "customer service",
        },
        sameAs: [
          "https://facebook.com/profile.php?id=61593375271673",
          "https://instagram.com/onelandmanystories",
          "https://youtube.com/@onelandmanystories",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://one-land-many-stories-trip.com/#website",
        name: "One Land, Many Stories trip",
        url: canonicalUrl,
        publisher: { "@id": "https://one-land-many-stories-trip.com/#organization" },
      },
    ],
  };

  return (
    <>
      <Head>
        <html lang={language} />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta
          property="og:image"
          content="https://images.pexels.com/photos/24193958/pexels-photo-24193958.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630"
        />
        <meta property="og:url" content={canonicalUrl} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta
          name="twitter:image"
          content="https://images.pexels.com/photos/24193958/pexels-photo-24193958.jpeg?auto=compress&cs=tinysrgb&w=1200"
        />

        {/* JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Head>

      <main>
        <Hero />
        <About />
        <Tours />
        <FAQ />
        <HammamExperience />
        <Contact />
      </main>
    </>
  );
}
