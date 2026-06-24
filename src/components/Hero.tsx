import { useTranslation } from "../TranslationContext";
import { ArrowRight, Star, Award, Shield, Users } from "lucide-react";
import { motion } from "motion/react";
import imgAssembly from "../assets/images/gallery_school_assembly_1782272750650.jpg";

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  const { t, language } = useTranslation();

  const stats = [
    {
      value: t("hero.stat_estd"),
      label: t("hero.stat_estd_lbl")
    },
    {
      value: t("hero.stat_students"),
      label: t("hero.stat_students_lbl")
    },
    {
      value: "40+", // Expert Educators
      label: language === "en" ? "Expert Educators" : "दक्ष शिक्षकहरू"
    },
    {
      value: "100%", // SEE Success Rate
      label: language === "en" ? "SEE Success Rate" : "एस.ई.ई. सफलता दर"
    }
  ];

  const handleNav = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Upper Hero Grid */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 min-h-[75vh]">
        {/* Left Column (Content) */}
        <div className="lg:col-span-7 p-6 sm:p-12 lg:p-20 flex flex-col justify-center relative">
          <div className="hidden sm:block absolute top-10 left-6 lg:left-20 w-20 h-1 bg-[#F4B400]"></div>
          <div className="space-y-6 mt-6 sm:mt-0">
            <h2 className="text-[#0F4C81] font-display text-sm font-bold tracking-[0.3em] uppercase">
              {language === "en" ? "Empowering Future Leaders" : "भविष्यका नेतृत्वकर्ताहरूको सशक्तिकरण"}
            </h2>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F4C81] leading-[1.1] tracking-tight">
              {language === "en" ? (
                <>
                  Quality Education<br />
                  <span className="text-[#F4B400]">For A Bright Future</span>
                </>
              ) : (
                t("hero.headline")
              )}
            </h1>
            <div className="space-y-2 py-4">
              <p className="text-base sm:text-lg text-gray-500 max-w-lg leading-relaxed">
                {t("hero.subheadline")}
              </p>
              <p className="text-sm sm:text-md font-medium text-gray-400 italic">
                उज्ज्वल भविष्यका लागि गुणस्तरीय शिक्षा
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => handleNav("admissions")}
                id="hero-apply-btn"
                className="bg-[#0F4C81] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold flex items-center gap-3 shadow-xl shadow-[#0F4C81]/20 hover:bg-[#0b3357] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>{language === "en" ? "Explore Admissions" : "भर्ना खोजी गर्नुहोस्"}</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => handleNav("contact")}
                id="hero-contact-btn"
                className="border-2 border-gray-200 text-[#0F4C81] px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {language === "en" ? "Contact School" : "विद्यालय सम्पर्क"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (Emblem / Building & Principal Snip) */}
        <div className="lg:col-span-5 relative flex items-center justify-center p-6 sm:p-10">
          <div className="w-full h-[350px] sm:h-[450px] lg:h-full rounded-[40px] bg-gray-100 overflow-hidden relative shadow-2xl border-8 border-white flex items-center justify-center">
            {/* Real Building Background image */}
            <img
              src={imgAssembly}
              alt="Shree Krishna Boarding School Campus"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0F4C81]/80 to-transparent"></div>
            
            {/* Principal glass card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/50">
              <p className="text-[#0F4C81] font-bold text-xs sm:text-sm mb-1">{t("principal.title")}</p>
              <p className="text-[11px] sm:text-xs text-gray-600 leading-relaxed italic">
                "{t("principal.message_p2").substring(0, 115)}..."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Stats Banner under Hero */}
      <section className="bg-[#0F4C81] text-white py-8 lg:py-0 lg:h-[140px] flex items-center border-t border-white/10">
        <div className="max-w-7xl mx-auto w-full px-6 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/20">
            {stats.map((stat, idx) => (
              <div key={idx} className="px-4 lg:px-8 text-center flex flex-col justify-center">
                <p className="text-[#F4B400] text-3xl sm:text-4xl font-bold tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[10px] uppercase tracking-widest mt-1.5 text-white/70 font-semibold leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
