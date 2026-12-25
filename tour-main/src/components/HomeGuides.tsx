import { Link } from "react-router-dom";
import { blogCards } from "../data/blogCards";
import { blogUi } from "../data/blogUi";
import { CARD_WIDTH, srcSetFor } from "../images";
import { useLanguage } from "../i18n";

/** Three travel guides on the home page, so visitors and search engines find them. */
export default function HomeGuides() {
  const { language, path } = useLanguage();
  const ui = blogUi[language];
  return (
    <section className="section-py bg-white">
      <div className="container-px mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold text-sand-900 sm:text-4xl">{ui.heading}</h2>
        <p className="mt-3 max-w-2xl text-lg text-sand-600">{ui.lead}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {blogCards.map((post) => (
            <Link key={post.slug} to={path(`/blog/${post.slug}`)} className="group block">
              <img
                src={post.image}
                srcSet={srcSetFor(post.image)}
                sizes={CARD_WIDTH}
                alt={post.text[language].imageAlt}
                width={600}
                height={400}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full rounded-2xl object-cover"
              />
              <h3 className="mt-4 font-display text-xl font-semibold text-sand-900 group-hover:text-terracotta-600">
                {post.text[language].title}
              </h3>
            </Link>
          ))}
        </div>
        <Link to={path("/blog")} className="mt-8 inline-block font-medium text-terracotta-600 hover:text-terracotta-700">
          {ui.more}
        </Link>
      </div>
    </section>
  );
}
