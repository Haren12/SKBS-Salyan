import { useTranslation } from "../TranslationContext";
import { Book, Monitor, FlaskConical, Tv, Trophy, Bus, ShieldAlert, Check } from "lucide-react";
import { motion } from "motion/react";

export default function FacilitiesPage() {
  const { t } = useTranslation();

  const facilitiesList = [
    {
      icon: <Book className="text-brand-blue w-6 h-6" />,
      title: t("facilities.library_title"),
      desc: t("facilities.library_desc"),
      highlights: ["Thousands of Reference Textbooks", "Nepali & English Storybooks", "Educational Journals", "Peaceful Reading Zone"]
    },
    {
      icon: <Monitor className="text-brand-blue w-6 h-6" />,
      title: t("facilities.comp_lab_title"),
      desc: t("facilities.comp_lab_desc"),
      highlights: ["Modern Intel Workstations", "Fully Configured internet Access", "Digital Literacy Lessons", "Introduction to coding"]
    },
    {
      icon: <FlaskConical className="text-brand-blue w-6 h-6" />,
      title: t("facilities.science_lab_title"),
      desc: t("facilities.science_lab_desc"),
      highlights: ["Practical Physics apparatus", "Chemistry chemical tests", "Biology specimens & microscopes", "Safe safety rules strictly enforced"]
    },
    {
      icon: <Tv className="text-brand-blue w-6 h-6" />,
      title: t("facilities.smart_class_title"),
      desc: t("facilities.smart_class_desc"),
      highlights: ["HD Interactive Smart boards", "Multimedia projectors", "Audio speakers setup", "Animated lesson plans"]
    },
    {
      icon: <Trophy className="text-brand-blue w-6 h-6" />,
      title: t("facilities.sports_title"),
      desc: t("facilities.sports_desc"),
      highlights: ["Standard Volleyball courts", "Kabaddi sand pits", "Indoor Table Tennis", "Annual Sports Olympiad meet"]
    },
    {
      icon: <Bus className="text-brand-blue w-6 h-6" />,
      title: t("facilities.transport_title"),
      desc: t("facilities.transport_desc"),
      highlights: ["Comfortable school buses", "Experienced license drivers", "GPS coordinate routing Salyan", "Daily drop-off & pick-up punctuality"]
    },
    {
      icon: <ShieldAlert className="text-brand-blue w-6 h-6" />,
      title: t("facilities.health_title"),
      desc: t("facilities.health_desc"),
      highlights: ["Equipped first aid kit station", "Regular child health evaluations", "Clean water purification filter systems", "Frequent school sanitation cycles"]
    }
  ];

  return (
    <div className="font-sans">
      {/* Page Header */}
      <section className="relative py-16 bg-brand-blue text-white text-center hero-gradient border-b border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-display font-bold text-brand-gold tracking-tight"
          >
            {t("facilities.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base text-gray-200 mt-2 max-w-2xl mx-auto"
          >
            {t("facilities.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* Grid List */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilitiesList.map((facility, index) => (
              <div
                key={index}
                className="p-6 sm:p-8 rounded-3xl bg-brand-light border border-brand-blue/5 hover:border-brand-blue/15 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-blue/5 text-brand-blue flex items-center justify-center shadow-inner mb-6">
                    {facility.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg text-brand-blue">
                    {facility.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mt-3">
                    {facility.desc}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100">
                  <ul className="space-y-2">
                    {facility.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs font-semibold text-gray-700">
                        <Check size={14} className="text-brand-gold mt-0.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
