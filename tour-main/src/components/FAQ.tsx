import { ChevronDown } from "lucide-react";
import { Head } from "vite-react-ssg";
import { useLanguage } from "../i18n";
import { siteText } from "../data/siteText";

export default function FAQ() {
  const { language } = useLanguage();
  const ui = siteText[language];
  const faqData = ui.faq;

  // JSON-LD FAQPage Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Head>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Head>

      <section id="faq" className="section-py bg-sand-50">
        <div className="container-px mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-terracotta-600 font-semibold text-sm uppercase tracking-widest mb-3">
              {ui.faqEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-sand-900 mb-4">
              {ui.faqHeading}
            </h2>
            <p className="text-lg text-sand-600 max-w-2xl mx-auto">
              {ui.faqText}
            </p>
          </div>

          <div className="space-y-3">
            {faqData.map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-sand-200 overflow-hidden transition-all duration-300 hover:border-terracotta-300 hover:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-5 select-none font-semibold text-sand-900 group-hover:text-terracotta-600 transition-colors">
                  <span className="text-start pe-4">{item.question}</span>
                  <ChevronDown className="h-5 w-5 flex-shrink-0 transition-transform duration-300 group-open:rotate-180 text-terracotta-500" />
                </summary>
                <div className="px-6 py-4 border-t border-sand-200 bg-sand-50 text-sand-700 leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 p-8 bg-white rounded-xl border border-terracotta-200 text-center">
            <p className="text-sand-700 mb-4">
              {ui.faqHelp}
            </p>
            <a
              href="#contact"
              className="inline-block px-6 py-2.5 bg-terracotta-500 text-white rounded-lg hover:bg-terracotta-600 transition-colors font-medium"
            >
              {ui.faqButton}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
