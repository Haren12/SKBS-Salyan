import { useState } from "react";
import { TranslationProvider } from "./TranslationContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import AcademicsPage from "./components/AcademicsPage";
import AdmissionsPage from "./components/AdmissionsPage";
import FacilitiesPage from "./components/FacilitiesPage";
import GalleryPage from "./components/GalleryPage";
import NewsPage from "./components/NewsPage";
import ContactPage from "./components/ContactPage";
import { motion, AnimatePresence } from "motion/react";

function MainContent() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage setCurrentPage={setCurrentPage} />;
      case "about":
        return <AboutPage isPage={true} setCurrentPage={setCurrentPage} />;
      case "academics":
        return <AcademicsPage />;
      case "admissions":
        return <AdmissionsPage />;
      case "facilities":
        return <FacilitiesPage />;
      case "gallery":
        return <GalleryPage />;
      case "news":
        return <NewsPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Sticky Header Navigation bar */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main interactive content frame with fade transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Navigation section */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default function App() {
  return (
    <TranslationProvider>
      <MainContent />
    </TranslationProvider>
  );
}
