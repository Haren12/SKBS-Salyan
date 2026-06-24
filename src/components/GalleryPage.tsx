import { useState } from "react";
import { useTranslation } from "../TranslationContext";
import { INITIAL_GALLERY } from "../data";
import { Maximize2, X, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GalleryCategory } from "../types";

export default function GalleryPage() {
  const { t, language } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<"all" | GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = selectedCategory === "all"
    ? INITIAL_GALLERY
    : INITIAL_GALLERY.filter(img => img.category === selectedCategory);

  const filters: { id: "all" | GalleryCategory; label: string }[] = [
    { id: "all", label: t("gallery.filter_all") },
    { id: "school", label: t("gallery.filter_school") },
    { id: "classroom", label: t("gallery.filter_classroom") },
    { id: "events", label: t("gallery.filter_events") },
    { id: "sports", label: t("gallery.filter_sports") },
  ];

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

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
            {t("gallery.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base text-gray-200 mt-2 max-w-2xl mx-auto"
          >
            {t("gallery.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-brand-light border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => {
                setSelectedCategory(filter.id);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all-custom cursor-pointer border ${
                selectedCategory === filter.id
                  ? "bg-brand-blue border-brand-blue text-white shadow-sm"
                  : "bg-white border-gray-200 text-gray-700 hover:border-brand-blue/30 hover:bg-gray-50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={image.id}
                  className="group relative rounded-2xl overflow-hidden border border-gray-100 shadow-md aspect-[4/3] bg-gray-100 cursor-pointer"
                  onClick={() => setLightboxIndex(index)}
                >
                  <img
                    src={image.url}
                    alt={image.caption}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />

                  {/* Gradient Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300 p-6 flex flex-col justify-end">
                    <Maximize2 size={22} className="text-brand-gold absolute top-4 right-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block">
                      {image.category === "school"
                        ? t("gallery.filter_school")
                        : image.category === "classroom"
                        ? t("gallery.filter_classroom")
                        : image.category === "events"
                        ? t("gallery.filter_events")
                        : t("gallery.filter_sports")}
                    </span>
                    <p className="text-xs text-white leading-relaxed mt-1 font-medium line-clamp-2">
                      {language === "en" ? image.caption : image.captionNe}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between p-4"
          >
            {/* Lightbox Header bar */}
            <div className="flex justify-between items-center text-white p-4">
              <span className="text-xs tracking-wider uppercase font-bold text-gray-400">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
              <div className="flex items-center gap-4">
                <a
                  href={filteredImages[lightboxIndex].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
                >
                  <Download size={14} />
                  <span>{t("gallery.view_original")}</span>
                </a>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Lightbox Mid View (Image + Arrows) */}
            <div className="flex-1 flex items-center justify-between gap-4 max-h-[70vh]">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer hover:scale-105 shrink-0"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Active Image container */}
              <div className="max-w-[85vw] max-h-full flex items-center justify-center">
                <img
                  src={filteredImages[lightboxIndex].url}
                  alt={filteredImages[lightboxIndex].caption}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer hover:scale-105 shrink-0"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Lightbox Footer text bar */}
            <div className="bg-brand-dark/80 p-6 rounded-2xl max-w-3xl mx-auto w-full border border-white/5 text-center mt-4">
              <span className="text-[10px] font-bold tracking-widest text-brand-gold uppercase block mb-1">
                {filteredImages[lightboxIndex].category === "school"
                  ? t("gallery.filter_school")
                  : filteredImages[lightboxIndex].category === "classroom"
                  ? t("gallery.filter_classroom")
                  : filteredImages[lightboxIndex].category === "events"
                  ? t("gallery.filter_events")
                  : t("gallery.filter_sports")}
              </span>
              <p className="text-white text-sm sm:text-base leading-relaxed font-medium">
                {language === "en" ? filteredImages[lightboxIndex].caption : filteredImages[lightboxIndex].captionNe}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
