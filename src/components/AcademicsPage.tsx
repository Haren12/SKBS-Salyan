import { useTranslation } from "../TranslationContext";
import { BookOpen, GraduationCap, Award, Compass, Layers, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function AcademicsPage() {
  const { t } = useTranslation();

  const programs = [
    {
      id: "ecd",
      title: t("academics.ecd_title"),
      desc: t("academics.ecd_desc"),
      age: "Age: 2.5 - 3.5 Years",
      focus: ["Play-based Learning", "Fine Motor Skills", "Social Interaction", "Sensory Discovery"],
      color: "border-rose-500/20 bg-rose-50/10",
      badgeColor: "bg-rose-100 text-rose-700"
    },
    {
      id: "kindergarten",
      title: t("academics.nursery_title"),
      desc: t("academics.nursery_desc"),
      age: "Age: 3.5 - 5 Years",
      focus: ["Basic Numeracy", "Phonics & Alphabets", "Rhymes & Singing", "Art & Craft Activities"],
      color: "border-amber-500/20 bg-amber-50/10",
      badgeColor: "bg-amber-100 text-amber-700"
    },
    {
      id: "primary",
      title: t("academics.primary_title"),
      desc: t("academics.primary_desc"),
      age: "Age: 5 - 10 Years",
      focus: ["Reading Fluency", "Logical Math Practice", "Practical Science Projects", "Bilingual Expression"],
      color: "border-emerald-500/20 bg-emerald-50/10",
      badgeColor: "bg-emerald-100 text-emerald-700"
    },
    {
      id: "lower-secondary",
      title: t("academics.lower_secondary_title"),
      desc: t("academics.lower_secondary_desc"),
      age: "Age: 10 - 13 Years",
      focus: ["Scientific Inquiry", "Advanced Grammar", "Social Environment Study", "Introductory ICT Skills"],
      color: "border-sky-500/20 bg-sky-50/10",
      badgeColor: "bg-sky-100 text-sky-700"
    },
    {
      id: "secondary",
      title: t("academics.secondary_title"),
      desc: t("academics.secondary_desc"),
      age: "Age: 13 - 16 Years",
      focus: ["Rigorous SEE Coaching", "Physics/Chemistry Labs", "Advanced Mathematics", "Secondary Career Guidance"],
      color: "border-brand-blue/20 bg-brand-blue/5",
      badgeColor: "bg-brand-blue/10 text-brand-blue"
    }
  ];

  return (
    <div className="font-sans">
      {/* Banner */}
      <section className="relative py-16 bg-brand-blue text-white text-center hero-gradient border-b border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl font-display font-bold text-brand-gold tracking-tight"
          >
            {t("academics.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base text-gray-200 mt-2 max-w-2xl mx-auto"
          >
            {t("academics.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* Curriculum Detail Block */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="p-8 md:p-12 bg-brand-light rounded-3xl border border-brand-blue/10 shadow-sm flex flex-col lg:flex-row items-center gap-10">
            <div className="lg:w-2/3 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/15 text-brand-blue rounded-lg text-xs font-semibold uppercase tracking-wider">
                <BookOpen size={14} className="text-brand-gold" />
                <span>Nepal Government Approved Stream</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-brand-blue tracking-tight leading-tight">
                {t("academics.curriculum_title")}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {t("academics.curriculum_desc")}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-brand-gold mt-0.5 shrink-0" />
                  <span className="text-sm font-semibold text-gray-700">Strict English-Medium Communication</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-brand-gold mt-0.5 shrink-0" />
                  <span className="text-sm font-semibold text-gray-700">Excellent Local Nepali Competence</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-brand-gold mt-0.5 shrink-0" />
                  <span className="text-sm font-semibold text-gray-700">Advanced Computer Coding (Scratch/QBasic)</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-brand-gold mt-0.5 shrink-0" />
                  <span className="text-sm font-semibold text-gray-700">Regular Laboratory Practical Sessions</span>
                </div>
              </div>
            </div>

            {/* Graphic Badge */}
            <div className="lg:w-1/3 flex justify-center">
              <div className="w-48 h-48 rounded-full border-4 border-dashed border-brand-gold/30 flex items-center justify-center p-4">
                <div className="w-40 h-40 rounded-full bg-brand-blue text-white flex flex-col items-center justify-center text-center p-4 shadow-xl border-2 border-brand-gold">
                  <Compass size={36} className="text-brand-gold animate-subtle-wave mb-1" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold">Estd.</span>
                  <span className="text-lg font-bold font-display">2053 B.S.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Levels Grid */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">
              Curriculum Blocks
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">
              Classwise Structure & Focus Areas
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              We divide student development into specialized pedagogies to ensure gradual and sound age-appropriate learning curves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((prog, idx) => (
              <div
                key={prog.id}
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 hover:shadow-lg flex flex-col justify-between ${prog.color}`}
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${prog.badgeColor}`}>
                      {prog.age}
                    </span>
                    <Layers size={18} className="text-gray-300" />
                  </div>

                  <h4 className="font-display font-bold text-xl text-brand-blue mt-5">
                    {prog.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed mt-3">
                    {prog.desc}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100">
                  <p className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-3">Key Focus Areas:</p>
                  <ul className="space-y-2">
                    {prog.focus.map((item, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs font-medium text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                        <span>{item}</span>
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
