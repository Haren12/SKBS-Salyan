import { useTranslation } from "../TranslationContext";
import { Award, Target, Eye, Users, ShieldCheck, ThumbsUp, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import imgPrincipal from "../assets/images/gallery_principal_rokaya_1782272766454.jpg";

interface AboutPageProps {
  isPage?: boolean; // True when rendered on the dedicated page, false on home page preview
  setCurrentPage?: (page: string) => void;
}

export default function AboutPage({ isPage = true, setCurrentPage }: AboutPageProps) {
  const { t } = useTranslation();

  const values = [
    {
      icon: <GraduationCap className="text-brand-blue w-6 h-6" />,
      title: "Academic Rigor",
      desc: "Challenging curriculums that prompt logical thought and prepare students for national milestones like SEE."
    },
    {
      icon: <ShieldCheck className="text-brand-blue w-6 h-6" />,
      title: "Moral Integrity",
      desc: "Instilling deep respect, honesty, and humanitarian values in alignment with Nepalese societal guidelines."
    },
    {
      icon: <ThumbsUp className="text-brand-blue w-6 h-6" />,
      title: "Holistic Care",
      desc: "Combining scientific and digital instruction with creative folk arts, district athletic contests, and sports."
    }
  ];

  return (
    <div className="font-sans">
      {/* Page Header (Only visible if rendered as standalone Page) */}
      {isPage && (
        <section className="relative py-16 bg-brand-blue text-white text-center hero-gradient border-b border-brand-gold/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl font-display font-bold text-brand-gold tracking-tight"
            >
              {t("about.title")}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm sm:text-base text-gray-200 mt-2 max-w-2xl mx-auto"
            >
              {t("about.subtitle")}
            </motion.p>
          </div>
        </section>
      )}

      {/* Main Intro & Mission/Vision */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side: Rich text */}
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest block">
                  Established 2053 B.S. (1996 A.D.)
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">
                  {t("about.subtitle")}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {t("about.intro_p1")}
              </p>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {t("about.intro_p2")}
              </p>

              {/* Read More button on homepage preview */}
              {!isPage && setCurrentPage && (
                <button
                  onClick={() => {
                    setCurrentPage("about");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  id="about-section-readmore-btn"
                  className="inline-flex items-center gap-1 bg-brand-blue hover:bg-brand-blue/90 text-white font-sans text-sm font-semibold px-5.5 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  <span>{t("about.read_more")}</span>
                  <span>→</span>
                </button>
              )}
            </div>

            {/* Right Side: Mission & Vision Cards */}
            <div className="space-y-6 lg:pl-6">
              {/* Mission Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-brand-light border border-brand-blue/10 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-500" />
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue text-white flex items-center justify-center shrink-0 shadow-md">
                    <Target size={22} className="text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-brand-blue">
                      {t("about.mission_title")}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">
                      {t("about.mission_desc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Vision Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-brand-light border border-brand-blue/10 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-500" />
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue text-white flex items-center justify-center shrink-0 shadow-md">
                    <Eye size={22} className="text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-brand-blue">
                      {t("about.vision_title")}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">
                      {t("about.vision_desc")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principal Message Section */}
      <section className="py-16 md:py-24 bg-brand-light border-y border-brand-blue/5" id="principal-message-section">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Principal Image with decoration - columns span 4 */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm w-full">
                {/* Visual Backdrop Frame */}
                <div className="absolute inset-0 bg-brand-blue rounded-3xl transform rotate-3 scale-102 group-hover:rotate-1 transition-transform duration-500 shadow-md" />
                <div className="absolute inset-0 bg-brand-gold rounded-3xl transform -rotate-2 scale-100 shadow-md" />
                {/* Principal Desk Image */}
                <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-gray-200 aspect-[4/5]">
                  <img
                    src={imgPrincipal}
                    alt="Principal Badal Thulung Rai Sitting at Desk"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white text-center">
                    <p className="text-lg font-display font-bold text-brand-gold">{t("principal.name")}</p>
                    <p className="text-xs text-gray-300 font-sans mt-0.5 tracking-wider uppercase">{t("principal.designation")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Principal Quote & Text - columns span 7 */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <span className="text-brand-gold font-semibold font-display text-sm tracking-wider uppercase block">
                  {t("principal.title")}
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">
                  {t("principal.greeting")}
                </h3>
              </div>

              {/* Message quotation styling */}
              <div className="relative bg-white p-6 sm:p-8 rounded-2xl border-l-4 border-brand-gold shadow-sm">
                <p className="text-gray-700 leading-relaxed italic text-sm sm:text-base">
                  &ldquo;{t("principal.message_p1")}&rdquo;
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>{t("principal.message_p2")}</p>
                <p>{t("principal.message_p3")}</p>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <div className="w-10 h-1 bg-brand-gold rounded" />
                <div>
                  <h4 className="font-display font-bold text-brand-blue text-base leading-tight">
                    {t("principal.name")}
                  </h4>
                  <p className="text-xs font-semibold text-brand-gold tracking-widest uppercase mt-0.5">
                    {t("principal.designation")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section (Only displayed on full page) */}
      {isPage && (
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
              <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">
                Our Educational Pillars
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">
                Our Foundational Core Values
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                At Shree Krishna Boarding School, we stand firmly on pillars that ensure we are moving student characters from darkness to light.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((v, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-brand-light border border-brand-blue/5 text-center flex flex-col items-center space-y-4 hover:border-brand-blue/20 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-blue/5 text-brand-blue flex items-center justify-center shadow-inner">
                    {v.icon}
                  </div>
                  <h4 className="font-display font-bold text-lg text-brand-dark">
                    {v.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
