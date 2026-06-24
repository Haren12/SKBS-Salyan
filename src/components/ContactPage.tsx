import React, { useState } from "react";
import { useTranslation } from "../TranslationContext";
import { Phone, Mail, MapPin, Clock, Facebook, Send, CheckCircle, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ContactMessage } from "../types";

export default function ContactPage() {
  const { t } = useTranslation();

  // Contact form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError(t("contact.error_msg"));
      return;
    }

    setIsSending(true);

    // Simulate Network response
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: "msg_" + Date.now(),
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString()
      };

      // Save to localStorage
      try {
        const existingRaw = localStorage.getItem("skbs_contact_messages");
        const existing: ContactMessage[] = existingRaw ? JSON.parse(existingRaw) : [];
        existing.unshift(newMessage);
        localStorage.setItem("skbs_contact_messages", JSON.stringify(existing));
      } catch (err) {
        console.error("Failed to write message to localstorage", err);
      }

      setIsSending(false);
      setSuccess(true);

      // Reset form
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1200);
  };

  const contactCards = [
    {
      icon: <MapPin className="text-brand-gold w-6 h-6" />,
      title: t("contact.address_lbl"),
      val: t("contact.address_val"),
      action: null
    },
    {
      icon: <Phone className="text-brand-gold w-6 h-6 animate-subtle-wave" />,
      title: t("contact.phone_lbl"),
      val: t("contact.phone_val"),
      action: "tel:9866167777"
    },
    {
      icon: <Mail className="text-brand-gold w-6 h-6" />,
      title: t("contact.email_lbl"),
      val: t("contact.email_val"),
      action: "mailto:info@shreekrishnaboarding.edu.np"
    },
    {
      icon: <Clock className="text-brand-gold w-6 h-6" />,
      title: t("contact.hours_lbl"),
      val: t("contact.hours_val"),
      action: null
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
            {t("contact.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base text-gray-200 mt-2 max-w-2xl mx-auto"
          >
            {t("contact.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* Main Grid: Info Cards + Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Coordinates Cards (Columns span 5) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-brand-gold font-bold text-xs uppercase tracking-widest font-display block">Administrative Office</span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">Contact Information</h3>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {contactCards.map((card, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-brand-light border border-brand-blue/5 shadow-sm flex gap-4 items-start hover:border-brand-blue/15 transition-all"
                  >
                    <div className="w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center shrink-0 shadow-md">
                      {card.icon}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-brand-blue uppercase tracking-wider">{card.title}</h4>
                      {card.action ? (
                        <a
                          href={card.action}
                          className="text-sm text-gray-700 font-semibold hover:text-brand-gold transition-colors mt-1 block leading-relaxed"
                        >
                          {card.val}
                        </a>
                      ) : (
                        <p className="text-sm text-gray-600 mt-1 block leading-relaxed">{card.val}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Chat Channels */}
              <div className="p-6 rounded-2xl border border-brand-gold/30 bg-brand-gold/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-brand-blue font-display">Instant Support channels:</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Click below to chat with our desks.</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href="https://wa.me/9866167777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold shadow-sm cursor-pointer"
                  >
                    <MessageSquare size={13} />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="https://www.facebook.com/shreekrishna.boardingschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-lg text-xs font-bold shadow-sm cursor-pointer"
                  >
                    <Facebook size={13} />
                    <span>Facebook Page</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Message Form (Columns span 7) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-brand-blue/10 shadow-xl">
              <div className="space-y-2 mb-8">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-brand-blue tracking-tight">
                  {t("contact.form_title")}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {t("contact.form_desc")}
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-6">
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold rounded-xl"
                    >
                      {error}
                    </motion.div>
                  )}
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 text-sm font-semibold rounded-xl flex items-center gap-2.5"
                    >
                      <CheckCircle size={18} className="text-emerald-500 shrink-0" />
                      <span>{t("contact.success_msg")}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                      {t("contact.lbl_name")}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="E.g. Ramesh Bhandari"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all bg-white"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                      {t("contact.lbl_email")}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E.g. ramesh@gmail.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all bg-white"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("contact.lbl_subject")}
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="E.g. Inquiry regarding class 8 hostel boarding seats"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all bg-white"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("contact.lbl_message")}
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type details of your message or inquiry..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none resize-none transition-all bg-white"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 bg-brand-blue hover:bg-brand-blue/95 text-white font-sans font-bold text-sm sm:text-base rounded-xl shadow transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  id="contact-submit-btn"
                >
                  {isSending ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
                      <span>{t("contact.btn_sending")}</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>{t("contact.btn_send")}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embedding */}
      <section className="relative h-[400px] w-full bg-gray-100 border-t border-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14051.465135111812!2d82.16434493390317!3d28.29177196657904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399813ab520443a5%3A0xe54df93b8feea976!2sBangad%20Kupinde!5e0!3m2!1sen!2snp!4v1719230000000!5m2!1sen!2snp"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Shree Krishna Boarding School Location in Salyan Nepal"
          id="google-maps-iframe"
        />
      </section>
    </div>
  );
}
