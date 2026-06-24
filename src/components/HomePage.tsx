import { useTranslation } from "../TranslationContext";
import Hero from "./Hero";
import AboutPage from "./AboutPage";
import { INITIAL_GALLERY, INITIAL_NEWS } from "../data";
import { Award, BookOpen, Star, Shield, Laptop, GraduationCap, ArrowRight, Heart, Sparkles, MapPin, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { NewsPost } from "../types";

interface HomePageProps {
  setCurrentPage: (page: string) => void;
}

export default function HomePage({ setCurrentPage }: HomePageProps) {
  const { t, language } = useTranslation();
  const [newsFeed, setNewsFeed] = useState<NewsPost[]>([]);

  // Load custom news if present from localStorage
  useEffect(() => {
    try {
      const localRaw = localStorage.getItem("skbs_news");
      if (localRaw) {
        setNewsFeed(JSON.parse(localRaw).slice(0, 3));
      } else {
        setNewsFeed(INITIAL_NEWS.slice(0, 3));
      }
    } catch {
      setNewsFeed(INITIAL_NEWS.slice(0, 3));
    }
  }, []);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Why choose us cards list
  const choices = [
    {
      icon: <Award className="text-brand-blue w-6 h-6" />,
      title: t("why_choose_us.quality_edu_title"),
      desc: t("why_choose_us.quality_edu_desc")
    },
    {
      icon: <Star className="text-brand-blue w-6 h-6" />,
      title: t("why_choose_us.teachers_title"),
      desc: t("why_choose_us.teachers_desc")
    },
    {
      icon: <Shield className="text-brand-blue w-6 h-6" />,
      title: t("why_choose_us.safe_env_title"),
      desc: t("why_choose_us.safe_env_desc")
    },
    {
      icon: <Laptop className="text-brand-blue w-6 h-6" />,
      title: t("why_choose_us.modern_learning_title"),
      desc: t("why_choose_us.modern_learning_desc")
    },
    {
      icon: <GraduationCap className="text-brand-blue w-6 h-6" />,
      title: t("why_choose_us.academic_results_title"),
      desc: t("why_choose_us.academic_results_desc")
    },
    {
      icon: <Heart className="text-brand-blue w-6 h-6" />,
      title: t("why_choose_us.student_focused_title"),
      desc: t("why_choose_us.student_focused_desc")
    }
  ];

  // Testimonials Slider
  const testimonials = [
    {
      quote: t("testimonials.parent_1_quote"),
      name: t("testimonials.parent_1_name"),
      role: t("testimonials.parent_1_role")
    },
    {
      quote: t("testimonials.parent_2_quote"),
      name: t("testimonials.parent_2_name"),
      role: t("testimonials.parent_2_role")
    },
    {
      quote: t("testimonials.alumni_3_quote"),
      name: t("testimonials.alumni_3_name"),
      role: t("testimonials.alumni_3_role")
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="font-sans bg-white">
      {/* 1. Hero Section */}
      <Hero setCurrentPage={setCurrentPage} />

      {/* 2. Short About Us & Principal Message (using modular component) */}
      <AboutPage isPage={false} setCurrentPage={setCurrentPage} />

      {/* 3. Why Choose Us Grid */}
      <section className="py-16 md:py-24 bg-brand-light border-y border-brand-blue/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">
              Educational Standards
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">
              {t("why_choose_us.title")}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t("why_choose_us.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {choices.map((choice, i) => (
              <div
                key={i}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 bg-brand-blue/5 text-brand-blue rounded-xl flex items-center justify-center shadow-inner mb-6">
                  {choice.icon}
                </div>
                <h4 className="font-display font-bold text-lg text-brand-blue">
                  {choice.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mt-3">
                  {choice.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Academics Block Preview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 border-b border-gray-100 pb-8">
            <div>
              <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">Academic Horizons</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight mt-1">Our Scholastic Streams</h3>
            </div>
            <button
              onClick={() => handlePageChange("academics")}
              className="inline-flex items-center gap-1 bg-brand-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-blue/90 transition-colors cursor-pointer"
            >
              <span>Explore Curriculum</span>
              <span>→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: t("academics.ecd_title"),
                desc: t("academics.ecd_desc"),
                badge: "Age 2.5 - 3.5 Years"
              },
              {
                title: t("academics.nursery_title"),
                desc: t("academics.nursery_desc"),
                badge: "Age 3.5 - 5 Years"
              },
              {
                title: t("academics.secondary_title"),
                desc: t("academics.secondary_desc"),
                badge: "Grade 9 - 10"
              }
            ].map((stream, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-brand-light border border-brand-blue/5 shadow-sm hover:shadow transition-shadow flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-brand-gold uppercase block">{stream.badge}</span>
                  <h4 className="font-display font-bold text-lg text-brand-blue mt-2">{stream.title}</h4>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-3">{stream.desc}</p>
                </div>
                <button
                  onClick={() => handlePageChange("academics")}
                  className="text-xs font-bold text-brand-blue uppercase tracking-wider text-left mt-5 hover:text-brand-gold transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Learn details</span>
                  <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Achievements Banner */}
      <section className="py-16 bg-brand-blue text-white hero-gradient relative overflow-hidden border-y border-brand-gold/20">
        <div className="absolute inset-0 bg-white/5 opacity-10 z-0 transform -rotate-6 scale-110" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">
              Outstanding Milestones
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              {t("achievements.title")}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {t("achievements.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: t("achievements.see_title"),
                desc: t("achievements.see_desc")
              },
              {
                title: t("achievements.sports_title"),
                desc: t("achievements.sports_desc")
              },
              {
                title: t("achievements.awards_title"),
                desc: t("achievements.awards_desc")
              },
              {
                title: t("achievements.cultural_title"),
                desc: t("achievements.cultural_desc")
              }
            ].map((ach, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-brand-gold/20 flex items-center justify-center mb-4">
                    <Sparkles className="text-brand-gold w-4.5 h-4.5" />
                  </div>
                  <h4 className="font-display font-bold text-base text-white leading-tight">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                    {ach.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview using uploaded images! */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 border-b border-gray-100 pb-8">
            <div>
              <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">Visual Chronicle</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight mt-1">Our School in Action</h3>
            </div>
            <button
              onClick={() => handlePageChange("gallery")}
              className="inline-flex items-center gap-1 bg-brand-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-blue/90 transition-colors cursor-pointer"
            >
              <span>View Full Gallery</span>
              <span>→</span>
            </button>
          </div>

          {/* Quick 3-image preview from real local assets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {INITIAL_GALLERY.slice(0, 3).map((image) => (
              <div
                key={image.id}
                onClick={() => handlePageChange("gallery")}
                className="group relative rounded-2xl overflow-hidden border border-gray-100 shadow-md aspect-[4/3] cursor-pointer"
              >
                <img
                  src={image.url}
                  alt={image.caption}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest">{image.category}</span>
                  <p className="text-xs text-white leading-relaxed mt-1 font-medium">
                    {language === "en" ? image.caption : image.captionNe}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Admission CTA Banner */}
      <section className="py-16 bg-brand-light border-y border-brand-blue/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-1 bg-brand-gold/15 border border-brand-gold/30 text-brand-blue px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase font-display">
            🎯 Admissions Open
          </div>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-brand-blue tracking-tight max-w-3xl mx-auto leading-tight">
            {t("admission_cta.banner_title")}
          </h3>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {t("admission_cta.banner_desc")}
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => handlePageChange("admissions")}
              className="w-full sm:w-auto px-8 py-3.5 bg-brand-blue hover:bg-brand-blue/95 text-white rounded-xl font-sans font-bold text-sm sm:text-base shadow-md cursor-pointer"
            >
              {t("admission_cta.apply_online")}
            </button>
            <button
              onClick={() => handlePageChange("contact")}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-gray-50 text-brand-blue border border-brand-blue/15 rounded-xl font-sans font-semibold text-sm sm:text-base cursor-pointer"
            >
              Contact Administration
            </button>
          </div>
        </div>
      </section>

      {/* 8. Notice & News Board Preview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 border-b border-gray-100 pb-8">
            <div>
              <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">School Bulletins</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight mt-1">Latest Notices & Announcements</h3>
            </div>
            <button
              onClick={() => handlePageChange("news")}
              className="inline-flex items-center gap-1 bg-brand-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-blue/90 transition-colors cursor-pointer"
            >
              <span>View Notice Board</span>
              <span>→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {newsFeed.map((post) => (
              <div
                key={post.id}
                onClick={() => handlePageChange("news")}
                className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-blue/10 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest bg-brand-blue/5 px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400">{post.date}</span>
                  </div>
                  <h4 className="font-display font-bold text-base text-brand-blue leading-snug line-clamp-2">
                    {language === "en" ? post.title : post.titleNe}
                  </h4>
                  <p className="text-xs text-gray-500 mt-2.5 leading-relaxed line-clamp-3">
                    {language === "en" ? post.summary : post.summaryNe}
                  </p>
                </div>
                <span className="text-xs font-bold text-brand-blue uppercase tracking-wider mt-5 hover:text-brand-gold transition-colors inline-flex items-center gap-1">
                  <span>Read Article</span>
                  <span>→</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials Slider */}
      <section className="py-16 md:py-24 bg-brand-dark text-white hero-gradient relative overflow-hidden border-t-4 border-brand-gold">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">
            Parental Testimonials
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            {t("testimonials.title")}
          </h3>

          {/* Slider box */}
          <div className="min-h-[180px] flex items-center justify-center px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 max-w-3xl"
              >
                <p className="text-base sm:text-lg md:text-xl text-gray-200 italic leading-relaxed font-serif">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </p>
                <div>
                  <h4 className="font-display font-bold text-brand-gold text-sm sm:text-base">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-gray-400 font-semibold tracking-wider uppercase mt-1">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 pt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeTestimonial === i ? "bg-brand-gold px-3" : "bg-white/20"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Simple Contact Snippet */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="p-8 sm:p-12 bg-brand-light border border-brand-blue/5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest block">Reach our office</span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">Connect with us today</h3>
              <p className="text-sm text-gray-500 max-w-md">Our staff are happy to assist you regarding admissions, hostels, or documentation.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
              <a
                href="tel:9866167777"
                className="px-6 py-3.5 bg-brand-blue hover:bg-brand-blue/95 text-white text-sm font-bold rounded-xl shadow-md text-center inline-flex items-center justify-center gap-2"
              >
                <Phone size={15} />
                <span>Call Desk: 9866167777</span>
              </a>
              <button
                onClick={() => handlePageChange("contact")}
                className="px-6 py-3.5 bg-white hover:bg-gray-50 text-brand-dark text-sm font-bold border border-gray-200 rounded-xl text-center cursor-pointer"
              >
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
