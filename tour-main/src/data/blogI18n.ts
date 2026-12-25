import type { LanguageCode } from "../i18n";
import { blogPosts, type BlogPost, type BlogTranslation } from "./blog";
import fr from "./blog.fr";
import es from "./blog.es";
import it from "./blog.it";
import ar from "./blog.ar";

const translations: Partial<Record<LanguageCode, Record<string, BlogTranslation>>> = { fr, es, it, ar };

/** The post in the visitor's language (falls back to English). */
export function localizePost(post: BlogPost, language: LanguageCode): BlogPost {
  const tr = translations[language]?.[post.slug];
  return tr ? { ...post, ...tr } : post;
}

export const localizedPosts = (language: LanguageCode) => blogPosts.map((post) => localizePost(post, language));
