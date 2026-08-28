import { Award, Users, MapPinned, Clock } from "lucide-react";
import { useLanguage } from "../i18n";

export default function About() {
  const { t } = useLanguage();

  const features = [
    {
      icon: MapPinned,
      title: t.about.features.localGuides,
      description: t.about.features.localGuidesText,
    },
    {
      icon: Users,
      title: t.about.features.groups,
      description: t.about.features.groupsText,
    },
    {
      icon: Clock,
      title: t.about.features.pickup,
      description: t.about.features.pickupText,
    },
    {
      icon: Award,
      title: t.about.features.trusted,
      description: t.about.features.trustedText,
    },
  ];

  return (
    <section id="about" className="section-py bg-sand-50">
      <div className="container-px mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-terracotta-600 font-semibold text-sm uppercase tracking-widest mb-3">
            {t.about.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-sand-900 mb-6">
            {t.about.heading}
          </h2>
          <p className="text-lg text-sand-700 max-w-3xl mx-auto leading-relaxed">
            {t.about.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-7 card-shadow card-shadow-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-terracotta-50 mb-5">
                <feature.icon className="h-7 w-7 text-terracotta-500" />
              </div>
              <h3 className="font-display text-lg font-semibold text-sand-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-sand-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
