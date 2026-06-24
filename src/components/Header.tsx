import { useState, useEffect } from "react";
import { useTranslation, Language } from "../TranslationContext";
import { Phone, Menu, X, Globe, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import schoolLogo from "../assets/images/school_logo_1782272709206.jpg";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const { language, setLanguage, t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: t("nav.home") },
    { id: "about", label: t("nav.about") },
    { id: "academics", label: t("nav.academics") },
    { id: "admissions", label: t("nav.admissions") },
    { id: "facilities", label: t("nav.facilities") },
    { id: "gallery", label: t("nav.gallery") },
    { id: "news", label: t("nav.news") },
    { id: "contact", label: t("nav.contact") },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ne" : "en");
  };

  return (
    <header className="h-20 bg-white border-b border-gray-100 px-4 md:px-10 flex items-center justify-between sticky top-0 z-50">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo Section */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 text-left focus:outline-none group"
          id="header-logo-btn"
        >
          {/* Visual Emblem */}
          <img
            src={schoolLogo}
            alt="Shree Krishna Boarding School Logo"
            className="w-12 h-12 object-contain transform group-hover:scale-105 transition-transform duration-300 rounded-full border border-gray-100"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="font-bold text-[#0F4C81] text-lg leading-tight uppercase tracking-tight">
              Shree Krishna
            </span>
            <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-semibold">
              Boarding School
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`py-1 font-sans text-sm font-semibold transition-colors cursor-pointer border-b-2 ${
                currentPage === item.id
                  ? "text-[#0F4C81] border-[#0F4C81]"
                  : "text-gray-500 border-transparent hover:text-[#0F4C81] hover:border-gray-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions & Lang Toggle */}
        <div className="hidden xl:flex items-center gap-6">
          {/* Custom Dual-Pill Language Switcher */}
          <div className="flex items-center bg-gray-100 rounded-full p-1 text-[11px] font-bold">
            <button
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                language === "en" ? "bg-white shadow-sm text-[#0F4C81]" : "text-gray-400 hover:text-[#0F4C81]"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("ne")}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                language === "ne" ? "bg-white shadow-sm text-[#0F4C81]" : "text-gray-400 hover:text-[#0F4C81]"
              }`}
            >
              नेपाली
            </button>
          </div>

          {/* Premium CTA Call Button */}
          <a
            href="tel:9866167777"
            id="header-call-btn"
            className="bg-[#F4B400] text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-opacity-90 shadow-lg shadow-[#F4B400]/20 transition-all duration-300 whitespace-nowrap"
          >
            {language === "en" ? "APPLY NOW" : "अहिले आवेदन दिनुहोस्"}
          </a>
        </div>

        {/* Mobile Navigation Toggles */}
        <div className="flex items-center gap-3 xl:hidden">
          {/* Custom Mobile Language Switcher Dual-Pill */}
          <div className="flex items-center bg-gray-100 rounded-full p-1 text-[10px] font-bold">
            <button
              onClick={() => setLanguage("en")}
              className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                language === "en" ? "bg-white shadow-xs text-[#0F4C81]" : "text-gray-400 hover:text-[#0F4C81]"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("ne")}
              className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                language === "ne" ? "bg-white shadow-xs text-[#0F4C81]" : "text-gray-400 hover:text-[#0F4C81]"
              }`}
            >
              NEP
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle-btn"
            className="p-2 text-[#0F4C81] rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-brand-dark/40 z-40 lg:hidden"
            />

            {/* Drawer Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.1, duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 w-[280px] bg-white z-50 shadow-2xl p-6 flex flex-col justify-between lg:hidden border-l border-gray-100"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <img
                      src={schoolLogo}
                      alt="Shree Krishna Boarding School Logo"
                      className="w-8 h-8 object-contain rounded-full border border-gray-100"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-display font-bold text-[#0F4C81] text-sm">SK Boarding School</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-gray-500 hover:text-[#0F4C81] hover:bg-gray-100 rounded-lg"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Navigation List */}
                <div className="flex flex-col space-y-2">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      id={`mobile-nav-link-${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl font-sans text-sm font-semibold transition-colors cursor-pointer ${
                        currentPage === item.id
                          ? "text-[#0F4C81] bg-[#0F4C81]/5"
                          : "text-gray-700 hover:bg-gray-50 hover:text-[#0F4C81]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Drawer Footer Calls */}
              <div className="pt-6 border-t border-gray-100 space-y-3">
                <a
                  href="tel:9866167777"
                  className="flex items-center justify-center gap-2 bg-[#0F4C81] text-white py-3 rounded-xl text-sm font-bold shadow-md w-full"
                >
                  <Phone size={15} className="text-[#F4B400]" />
                  <span>Call: 9866167777</span>
                </a>
                <div className="text-center text-[10px] text-gray-400 font-sans">
                  Devasthal, Bangad Kupinde Ward 1, Salyan
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
