import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";
import { siteText } from "../data/siteText";
import { useLanguage } from "../i18n";

/** Built as 404.html: Vercel serves it with a real 404 status for unknown addresses. */
export default function NotFoundPage() {
  const { language, path } = useLanguage();
  const ui = siteText[language].notFound;
  return (
    <>
      <Head>
        <title>{`${ui.title} | One Land`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="container-px mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center pt-28 text-center">
        <h1 className="font-display text-4xl font-bold text-sand-900">{ui.title}</h1>
        <p className="mt-4 text-lg text-sand-700">{ui.text}</p>
        <Link to={path("/")} className="btn-primary mt-8">{ui.button}</Link>
      </main>
    </>
  );
}
