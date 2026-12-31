import PageHead from "../components/PageHead";
import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { blogPosts } from "../data/blog";
import { localizedPosts } from "../data/blogI18n";
import { blogUi } from "../data/blogUi";
import { CARD_WIDTH, srcSetFor } from "../images";
import { useLanguage } from "../i18n";
import { toAbsoluteUrl } from "../seo";
import { siteText } from "../data/siteText";
import { absoluteUrl } from "../lang";


export default function BlogIndexPage() {
  const { language, dir, path } = useLanguage();
  const ui = blogUi[language];
  const posts = localizedPosts(language);
  const title = siteText[language].blogTitle;
  const description = siteText[language].blogDescription;
  const canonicalUrl = absoluteUrl("/blog", language);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "One Land, Many Stories trip – Morocco travel guides",
    url: canonicalUrl,
    inLanguage: language,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`, language),
      datePublished: post.date,
      image: toAbsoluteUrl(post.image),
    })),
  };

  return (
    <>
      <PageHead>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={toAbsoluteUrl(blogPosts[0].image)} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </PageHead>

      <main className="min-h-screen bg-white" dir={dir}>
        <div className="bg-sand-50 border-b border-sand-200 pt-24">
          <div className="container-px mx-auto max-w-6xl py-12">
            <p className="text-sm font-semibold uppercase tracking-wide text-terracotta-600">{ui.eyebrow}</p>
            <h1 className="mt-2 font-display text-4xl font-bold text-sand-900 sm:text-5xl">{ui.heading}</h1>
            <p className="mt-4 max-w-2xl text-lg text-sand-600">
              {ui.lead}
            </p>
          </div>
        </div>

        <div className="container-px mx-auto max-w-6xl py-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <article key={post.slug} className="group overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm transition hover:shadow-md">
                <Link to={path(`/blog/${post.slug}`)} className="block">
                  <div className="aspect-[4/3] overflow-hidden bg-sand-100">
                    <img
                      src={post.image}
                      srcSet={srcSetFor(post.image)}
                      sizes={CARD_WIDTH}
                      alt={post.imageAlt}
                      loading={index < 3 ? "eager" : "lazy"}
                      {...(index === 0 ? { fetchpriority: "high" } : {})}
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-xl font-semibold text-sand-900 group-hover:text-terracotta-600">{post.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-sand-600">{post.description}</p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-sand-500">
                      <Clock className="h-3.5 w-3.5" /> {post.readMinutes} {ui.minRead}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
