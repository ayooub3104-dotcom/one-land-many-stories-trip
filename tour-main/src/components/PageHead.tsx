import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { useLanguage } from "../i18n";
import { LANGUAGES, absoluteUrl, stripLanguage, type LanguageCode } from "../lang";

const OG_LOCALE: Record<LanguageCode, string> = { en: "en_US", fr: "fr_FR", es: "es_ES", it: "it_IT", ar: "ar_MA" };

/**
 * The head tags of a page, plus the ones every page shares (language, robots, translations).
 * Keep one single <Head> per page: with two, the browser first applied the shared one alone, and the
 * canonical link, description and structured data were missing for a moment while the page started.
 */
export default function PageHead({ children, indexable = true }: { children: ReactNode; indexable?: boolean }) {
  const { dir, language } = useLanguage();
  const basePath = stripLanguage(useLocation().pathname);
  return (
    <Head>
      <html lang={language} dir={dir} />
      <meta
        name="robots"
        content={indexable ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" : "noindex, nofollow"}
      />
      <meta property="og:locale" content={OG_LOCALE[language]} />
      {indexable && LANGUAGES.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={absoluteUrl(basePath, code)} />
      ))}
      {indexable && <link rel="alternate" hrefLang="x-default" href={absoluteUrl(basePath, "en")} />}
      {children}
    </Head>
  );
}
