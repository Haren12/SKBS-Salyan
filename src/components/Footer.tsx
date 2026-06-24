import { useTranslation } from "../TranslationContext";
import { Phone, Mail, MapPin, Clock, Facebook, MessageSquare } from "lucide-react";
import schoolLogo from "../assets/images/school_logo_1782272709206.jpg";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const { t } = useTranslation();

  const handleLinkClick = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white text-gray-600 font-sans border-t border-gray-100">
      {/* Upper Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & School Mission Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={schoolLogo}
                alt="Shree Krishna Boarding School Logo"
                className="w-11 h-11 object-contain rounded-full border border-gray-100"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="font-display font-bold text-[#0F4C81] text-base block leading-tight uppercase tracking-tight">
                  Shree Krishna
                </span>
                <span className="text-[10px] font-semibold text-gray-500 tracking-wider uppercase block">
                  Boarding School
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed pt-2">
              {t("footer.tagline")}
            </p>
            <div className="flex space-x-3 pt-3">
              {/* Facebook Page link */}
              <a
                href="https://www.facebook.com/shreekrishna.boardingschool"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 bg-gray-50 text-[#0F4C81] hover:bg-[#0F4C81]/5 rounded-full flex items-center justify-center transition-all duration-300 border border-gray-100"
                aria-label="Facebook Link"
                id="footer-facebook-link"
              >
                <Facebook size={18} />
              </a>
              {/* WhatsApp click to chat link */}
              <a
                href="https://wa.me/9866167777"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 bg-gray-50 text-emerald-600 hover:bg-emerald-50 rounded-full flex items-center justify-center transition-all duration-300 border border-gray-100"
                aria-label="WhatsApp Link"
                id="footer-whatsapp-link"
              >
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-display font-semibold text-[#0F4C81] text-[15px] tracking-wide mb-6 border-l-2 border-[#F4B400] pl-3 uppercase">
              {t("footer.quick_links")}
            </h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { id: "home", label: t("nav.home") },
                { id: "about", label: t("nav.about") },
                { id: "academics", label: t("nav.academics") },
                { id: "admissions", label: t("nav.admissions") },
                { id: "facilities", label: t("nav.facilities") },
                { id: "gallery", label: t("nav.gallery") },
                { id: "news", label: t("nav.news") },
                { id: "contact", label: t("nav.contact") },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="hover:text-[#0F4C81] text-gray-500 transition-colors duration-200 text-left cursor-pointer flex items-center gap-1 group"
                    id={`footer-link-${link.id}`}
                  >
                    <span className="text-[#F4B400] opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-1 group-hover:translate-x-0">
                      →
                    </span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* School Categories Column */}
          <div>
            <h3 className="font-display font-semibold text-[#0F4C81] text-[15px] tracking-wide mb-6 border-l-2 border-[#F4B400] pl-3 uppercase">
              {t("academics.title")}
            </h3>
            <ul className="space-y-3.5 text-sm text-gray-500">
              <li>• Early Childhood Development (ECD)</li>
              <li>• Nursery & Kindergarten Classes</li>
              <li>• Primary Schooling (Grades 1-5)</li>
              <li>• Lower Secondary Education (Grades 6-8)</li>
              <li>• Secondary SEE Stream (Grades 9-10)</li>
              <li>• Computer and Digital Literacy</li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h3 className="font-display font-semibold text-[#0F4C81] text-[15px] tracking-wide mb-6 border-l-2 border-[#F4B400] pl-3 uppercase">
              {t("footer.contact_info")}
            </h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex gap-3 leading-relaxed">
                <MapPin size={18} className="text-[#0F4C81] shrink-0 mt-0.5" />
                <span>Devasthal, Bangad Kupinde Municipality-1, Salyan, Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#0F4C81] shrink-0" />
                <a href="tel:9866167777" className="hover:text-[#0F4C81] transition-colors font-semibold text-gray-700">9866167777</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#0F4C81] shrink-0" />
                <a href="mailto:info@shreekrishnaboarding.edu.np" className="hover:text-[#0F4C81] transition-colors break-all">
                  info@shreekrishnaboarding.edu.np
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-[#0F4C81] shrink-0" />
                <span> Mon - Fri: 9:00 AM - 4:30 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower Footer Bar */}
      <div className="bg-[#F8FAFC] border-t border-gray-100 text-xs text-gray-500 py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="space-y-1">
            <p className="text-gray-600 font-medium">
              {t("footer.copyright")}
            </p>
            <p className="text-gray-400 text-[11px]">
              {t("footer.local_authority")}
            </p>
          </div>
          <div className="text-gray-400 text-[11px] max-w-xs md:text-right leading-relaxed">
            Crafted for excellence. Connecting local Nepalese values with international standards of English medium education.
          </div>
        </div>
      </div>
    </footer>
  );
}
