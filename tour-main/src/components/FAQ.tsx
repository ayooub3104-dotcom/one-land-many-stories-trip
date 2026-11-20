import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Head } from "vite-react-ssg";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What types of desert tours do you offer in Marrakech?",
    answer:
      "We offer a variety of desert tours including half-day desert trips to Agafay, full-day Sahara desert adventures, private desert tours, and group desert tours. Our experiences include camel rides, cultural visits to Berber villages, sunset experiences, and overnight desert camps.",
  },
  {
    question: "Do you offer private tours or only group tours?",
    answer:
      "We offer both private tours and group tours to suit your preferences. Private tours can be customized according to your interests and schedule, while our group tours are a great way to meet other travelers. All tours include transportation, experienced local guides, and can be tailored to your needs.",
  },
  {
    question: "What is included in a typical Marrakech desert tour package?",
    answer:
      "Our desert tour packages typically include hotel pickup and drop-off, transportation, experienced local guides, meals (lunch and/or dinner depending on tour length), camel rides, visits to traditional Berber villages, and cultural experiences. For overnight tours, accommodation in desert camps with traditional Moroccan hospitality is included.",
  },
  {
    question: "What is the best time to visit the Marrakech desert?",
    answer:
      "The best time for desert tours in Marrakech is between October and April when temperatures are mild. Summer months (June-August) can be very hot. We operate year-round and adjust our tour schedules based on weather conditions. Early morning or sunset desert trips are recommended for the most comfortable experience.",
  },
  {
    question: "Are your tours suitable for families with children?",
    answer:
      "Yes! Our private and group desert tours are family-friendly. We can customize tour itineraries to suit children's age and interests. Our local guides are experienced with families and can provide authentic cultural experiences while ensuring everyone's comfort and safety during the desert adventure.",
  },
  {
    question: "How far in advance should I book my desert tour?",
    answer:
      "We recommend booking at least 48 hours in advance to ensure availability for private or group tours. However, we may accommodate last-minute bookings depending on our schedule. Contact us via WhatsApp or email for immediate assistance with your desert tour booking.",
  },
];

export default function FAQ() {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggleFAQ = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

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
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-sand-900 mb-4">
              Frequently Asked Questions About Marrakech Desert Tours
            </h2>
            <p className="text-lg text-sand-600 max-w-2xl mx-auto">
              Find answers to common questions about our private desert tours, group adventures, and cultural experiences
            </p>
          </div>

          <div className="space-y-3">
            {faqData.map((item, index) => (
              <details
                key={index}
                open={openIndices.includes(index)}
                onClick={() => toggleFAQ(index)}
                className="group bg-white rounded-xl border border-sand-200 overflow-hidden cursor-pointer transition-all duration-300 hover:border-terracotta-300 hover:shadow-md"
              >
                <summary className="flex items-center justify-between px-6 py-5 select-none font-semibold text-sand-900 group-hover:text-terracotta-600 transition-colors">
                  <span className="text-left pr-4">{item.question}</span>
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
              Can't find the answer you're looking for? Our team is here to help.
            </p>
            <a
              href="#contact"
              className="inline-block px-6 py-2.5 bg-terracotta-500 text-white rounded-lg hover:bg-terracotta-600 transition-colors font-medium"
            >
              Contact Us About Your Tour
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
