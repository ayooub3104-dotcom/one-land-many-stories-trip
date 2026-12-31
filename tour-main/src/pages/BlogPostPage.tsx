import PageHead from "../components/PageHead";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import { blogPosts, getBlogPost } from "../data/blog";
import { localizePost } from "../data/blogI18n";
import { blogUi } from "../data/blogUi";
import { FULL_WIDTH, srcSetFor } from "../images";
import { contactInfo, getLocalizedTours, getTourWhatsAppLink } from "../data/tours";
import { useLanguage } from "../i18n";
import { fitTitle, seoDescription, toAbsoluteUrl } from "../seo";
import { SITE_URL, absoluteUrl } from "../lang";


export default function BlogPostPage() {
  const { slug = "" } = useParams();
  const { language, dir, path } = useLanguage();
  const base = getBlogPost(slug);
  if (!base) return <Navigate to={path("/blog")} replace />;
  const post = localizePost(base, language); // text shown on the page
  const ui = blogUi[language];

  const tours = getLocalizedTours(language);
  const related = post.relatedTours
    .map((id) => tours.find((tour) => tour.id === id))
    .filter((tour): tour is NonNullable<typeof tour> => Boolean(tour));
  // The next three guides in the list, so every guide receives links and not only the first ones.
  const position = blogPosts.findIndex((p) => p.slug === post.slug);
  const others = [1, 2, 3].map((step) => localizePost(blogPosts[(position + step) % blogPosts.length], language));
  const lastChange = post.updated ?? post.date;

  const canonicalUrl = absoluteUrl(`/blog/${post.slug}`, language);
  const metaTitle = language === "en" ? post.metaTitle : fitTitle(post.title);
  const metaDescription = seoDescription(post.description, post.description);
  const image = toAbsoluteUrl(post.image);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    inLanguage: language,
    image,
    datePublished: post.date,
    dateModified: lastChange,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: "One Land, Many Stories trip", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "One Land, Many Stories trip",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.home, item: absoluteUrl("/", language) },
      { "@type": "ListItem", position: 2, name: ui.blog, item: absoluteUrl("/blog", language) },
      { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
    ],
  };

  return (
    <>
      <PageHead>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={image} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="article:published_time" content={post.date} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={image} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </PageHead>

      <main className="min-h-screen bg-white" dir={dir}>
        <div className="bg-sand-50 border-b border-sand-200 pt-24">
          <div className="container-px mx-auto max-w-3xl py-4">
            <nav className="flex flex-wrap items-center gap-2 text-sm" aria-label="Breadcrumb">
              <Link to={path("/")} className="font-medium text-terracotta-600 hover:text-terracotta-700">{ui.home}</Link>
              <span className="text-sand-400">/</span>
              <Link to={path("/blog")} className="font-medium text-terracotta-600 hover:text-terracotta-700">{ui.blog}</Link>
              <span className="text-sand-400">/</span>
              <span className="font-medium text-sand-600">{post.title}</span>
            </nav>
          </div>
        </div>

        <header className="container-px mx-auto max-w-3xl pt-10">
          <h1 className="font-display text-3xl font-bold leading-tight text-sand-900 sm:text-4xl">{post.title}</h1>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-sand-500">
            <Clock className="h-4 w-4" /> {post.readMinutes} {ui.minRead} ·{" "}
            <time dateTime={lastChange}>
              {new Date(lastChange).toLocaleDateString(ui.locale, { day: "numeric", month: "long", year: "numeric" })}
            </time>
          </p>
        </header>

        <div className="container-px mx-auto mt-8 max-w-4xl">
          <img
            src={post.image}
            srcSet={srcSetFor(post.image)}
            sizes={FULL_WIDTH}
            width={1200}
            height={675}
            alt={post.imageAlt}
            className="aspect-[16/9] w-full rounded-2xl object-cover"
            decoding="async"
            {...{ fetchpriority: "high" }}
          />
        </div>

        <div className="container-px mx-auto max-w-3xl py-10 text-lg leading-8 text-sand-700">
          <p className="text-xl leading-8 text-sand-800">{post.intro}</p>

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="font-display text-2xl font-semibold text-sand-900">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4">{p}</p>
              ))}
              {section.list && (
                <ul className="mt-4 list-disc space-y-2 ps-6">
                  {section.list.map((item) => (
                    <li key={item.slice(0, 40)}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {related.length > 0 && (
            <section className="mt-12 rounded-2xl bg-sand-50 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-sand-900">{ui.toursTitle}</h2>
              <ul className="mt-5 space-y-3">
                {related.map((tour) => (
                  <li key={tour.id}>
                    <Link
                      to={path(`/tours/${tour.id}`)}
                      className="flex items-center justify-between gap-4 rounded-xl bg-white px-5 py-4 text-base font-medium text-sand-900 shadow-sm transition hover:text-terracotta-600"
                    >
                      <span>
                        {tour.name}
                        <span className="block text-sm font-normal text-sand-500">{tour.duration}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
              {related[0] && (
                <a
                  href={getTourWhatsAppLink(related[0])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-white transition hover:opacity-90"
                >
                  <MessageCircle className="h-5 w-5" /> {ui.ask}
                </a>
              )}
              <p className="mt-3 text-sm text-sand-500">{ui.call} <span dir="ltr">{contactInfo.phone}</span></p>
            </section>
          )}

          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-sand-900">{ui.faqTitle}</h2>
            <div className="mt-4 divide-y divide-sand-200 rounded-2xl border border-sand-200">
              {post.faq.map((item) => (
                <details key={item.q} className="group p-5">
                  <summary className="cursor-pointer list-none font-semibold text-sand-900">{item.q}</summary>
                  <p className="mt-3 text-base leading-7 text-sand-600">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-sand-900">{ui.more}</h2>
            <ul className="mt-4 space-y-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link to={path(`/blog/${p.slug}`)} className="font-medium text-terracotta-600 hover:text-terracotta-700">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
