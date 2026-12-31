import PageHead from "../components/PageHead";
import { Link } from "react-router-dom";
import HammamExperience from "../components/HammamExperience";
import { HAMMAM_PACKAGES, hammamPhotos } from "../data/hammam";
import { hammamPage } from "../data/hammamPage";
import { useLanguage } from "../i18n";
import { FULL_WIDTH, srcSetFor } from "../images";
import { absoluteUrl } from "../lang";
import { fitTitle, toAbsoluteUrl } from "../seo";

const MAIN_IMAGE = "/images/hammam-1.webp";

/** "Hammam in Marrakech": how it works, what to wear, prices and booking. */
export default function HammamPage() {
  const { language, t, path } = useLanguage();
  const text = hammamPage[language];
  const url = absoluteUrl("/hammam", language);
  const title = fitTitle(text.metaTitle);
  const image = toAbsoluteUrl(MAIN_IMAGE);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: text.title,
    description: text.metaDescription,
    serviceType: "Hammam",
    url,
    image,
    areaServed: { "@type": "City", name: "Marrakech" },
    provider: { "@id": "https://one-land-many-stories-trip.com/#organization" },
    offers: HAMMAM_PACKAGES.map((item) => ({
      "@type": "Offer",
      name: t.hammam.packages[item.id],
      price: item.mad,
      priceCurrency: "MAD",
      url,
    })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: text.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.nav.home, item: absoluteUrl("/", language) },
      { "@type": "ListItem", position: 2, name: t.nav.hammam, item: url },
    ],
  };

  return (
    <>
      <PageHead>
        <title>{title}</title>
        <meta name="description" content={text.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={text.metaDescription} />
        <meta property="og:image" content={image} />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={text.metaDescription} />
        <meta name="twitter:image" content={image} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </PageHead>

      <main className="bg-white">
        <div className="container-px mx-auto max-w-3xl pb-10 pt-28">
          <nav className="flex items-center gap-2 text-sm" aria-label={t.nav.hammam}>
            <Link to={path("/")} className="font-medium text-terracotta-600 hover:text-terracotta-700">{t.nav.home}</Link>
            <span className="text-sand-700">/</span>
            <span className="font-medium text-sand-700">{t.nav.hammam}</span>
          </nav>
          <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-sand-900 sm:text-5xl">{text.title}</h1>
          <p className="mt-5 text-lg leading-8 text-sand-800">{text.intro}</p>
          <a href="#hammam" className="btn-primary mt-6">
            {t.hammam.bookNow} · {t.hammam.from} {HAMMAM_PACKAGES[0].eur} €
          </a>
        </div>
        <div className="container-px mx-auto max-w-5xl">
          <img
            src={MAIN_IMAGE}
            srcSet={srcSetFor(MAIN_IMAGE)}
            sizes={FULL_WIDTH}
            alt={hammamPhotos[language][0]}
            width={1400}
            height={788}
            decoding="async"
            {...{ fetchpriority: "high" }}
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
        </div>

        <div className="container-px mx-auto max-w-3xl py-12 text-lg leading-8 text-sand-800">
          {text.blocks.map((block, index) => (
            <section key={block.heading} className={index ? "mt-12" : ""}>
              <h2 className="font-display text-2xl font-bold text-sand-900 sm:text-3xl">{block.heading}</h2>
              {block.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-4">{paragraph}</p>)}
              {block.list && (index === 0 ? (
                <ol className="mt-5 list-decimal space-y-3 ps-6 marker:font-semibold marker:text-terracotta-600">
                  {block.list.map((item) => <li key={item}>{item}</li>)}
                </ol>
              ) : (
                <ul className="mt-5 list-disc space-y-3 ps-6 marker:text-terracotta-600">
                  {block.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ))}
            </section>
          ))}
        </div>

        <HammamExperience />

        <section className="container-px mx-auto max-w-3xl py-16">
          <h2 className="font-display text-2xl font-bold text-sand-900 sm:text-3xl">{text.faqHeading}</h2>
          <dl className="mt-6 divide-y divide-sand-200 border-y border-sand-200">
            {text.faq.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="text-lg font-semibold text-sand-900">{item.q}</dt>
                <dd className="mt-2 leading-7 text-sand-800">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </>
  );
}
