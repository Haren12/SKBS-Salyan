import React, { useState } from "react";
import { useTranslation } from "../TranslationContext";
import { HelpCircle, FileCheck2, ClipboardList, PenTool, CheckCircle, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AdmissionApplication } from "../types";

export default function AdmissionsPage() {
  const { t } = useTranslation();

  // Form states
  const [studentName, setStudentName] = useState("");
  const [grade, setGrade] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("male");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [prevSchool, setPrevSchool] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Reset messages
    setError("");
    setSuccess(false);

    // Validation
    if (!studentName.trim() || !grade || !dob.trim() || !parentName.trim() || !phone.trim() || !address.trim()) {
      setError(t("admission_page.error_msg"));
      return;
    }

    setIsSubmitting(true);

    // Simulate Network Request
    setTimeout(() => {
      // Create application record
      const newApplication: AdmissionApplication = {
        id: "adm_" + Date.now(),
        studentName,
        grade,
        dob,
        gender,
        parentName,
        phone,
        email,
        prevSchool,
        address,
        message,
        status: "pending",
        submittedAt: new Date().toISOString()
      };

      // Push to LocalStorage for CMS tracking!
      try {
        const existingRaw = localStorage.getItem("skbs_admissions");
        const existing: AdmissionApplication[] = existingRaw ? JSON.parse(existingRaw) : [];
        existing.unshift(newApplication);
        localStorage.setItem("skbs_admissions", JSON.stringify(existing));
      } catch (err) {
        console.error("Failed to write admission to localStorage", err);
      }

      setIsSubmitting(false);
      setSuccess(true);

      // Reset form fields
      setStudentName("");
      setGrade("");
      setDob("");
      setParentName("");
      setPhone("");
      setEmail("");
      setPrevSchool("");
      setAddress("");
      setMessage("");
    }, 1500);
  };

  const steps = [
    {
      num: "01",
      icon: <ClipboardList className="text-brand-gold w-6 h-6" />,
      title: t("admission_page.step1_title"),
      desc: t("admission_page.step1_desc")
    },
    {
      num: "02",
      icon: <PenTool className="text-brand-gold w-6 h-6" />,
      title: t("admission_page.step2_title"),
      desc: t("admission_page.step2_desc")
    },
    {
      num: "03",
      icon: <FileCheck2 className="text-brand-gold w-6 h-6" />,
      title: t("admission_page.step3_title"),
      desc: t("admission_page.step3_desc")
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
            {t("admission_page.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base text-gray-200 mt-2 max-w-2xl mx-auto"
          >
            {t("admission_page.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* Guidelines & Steps */}
      <section className="py-16 bg-brand-light border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-brand-gold font-display font-bold text-xs uppercase tracking-widest">
              How To Enroll
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">
              {t("admission_page.guide_title")}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Following these simple procedural checkmarks guarantees a swift, warm, and clear entry orientation for your child.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm relative group hover:shadow-md transition-shadow"
              >
                <div className="absolute top-4 right-6 text-4xl font-display font-black text-brand-blue/5 group-hover:text-brand-blue/10 transition-colors">
                  {step.num}
                </div>
                <div className="w-12 h-12 rounded-xl bg-brand-blue flex items-center justify-center shadow-md shrink-0 mb-6">
                  {step.icon}
                </div>
                <h4 className="font-display font-bold text-lg text-brand-blue">
                  {step.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed mt-3">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Form Section */}
      <section className="py-16 bg-white" id="admission-form-block">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 bg-white rounded-3xl border border-brand-blue/10 shadow-xl relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-brand-gold text-brand-dark px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase shadow-sm flex items-center gap-1.5">
              <ShieldCheck size={14} />
              <span>Secure Admissions Portal</span>
            </div>

            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue tracking-tight">
                {t("admission_page.form_title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {t("admission_page.form_desc")}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Notifications */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-rose-50 text-rose-700 text-sm font-semibold rounded-xl border border-rose-100 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
                {success && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-5 bg-emerald-50 text-emerald-800 text-sm font-semibold rounded-xl border border-emerald-100 flex flex-col sm:flex-row items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow">
                      <CheckCircle size={18} />
                    </div>
                    <div>
                      <p className="font-bold">{t("admission_page.success_msg")}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Student name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_student_name")}
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="E.g. Pravesh Rokaya"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all"
                  />
                </div>

                {/* Applied Grade */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_grade")}
                  </label>
                  <select
                    required
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none bg-white transition-all"
                  >
                    <option value="">-- Choose Grade --</option>
                    <option value="ECD">ECD (Early Childhood)</option>
                    <option value="Nursery">Nursery</option>
                    <option value="LKG">LKG (Lower KG)</option>
                    <option value="UKG">UKG (Upper KG)</option>
                    <option value="Class 1">Class 1</option>
                    <option value="Class 2">Class 2</option>
                    <option value="Class 3">Class 3</option>
                    <option value="Class 4">Class 4</option>
                    <option value="Class 5">Class 5</option>
                    <option value="Class 6">Class 6</option>
                    <option value="Class 7">Class 7</option>
                    <option value="Class 8">Class 8</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10 (SEE Preparation)</option>
                  </select>
                </div>

                {/* DOB */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_dob")}
                  </label>
                  <input
                    type="text"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    placeholder="E.g. 2072-04-12 or 2015-07-28"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all"
                  />
                </div>

                {/* Gender */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_gender")}
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["male", "female", "other"].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`py-3 rounded-xl border text-sm font-semibold capitalize transition-all cursor-pointer ${
                          gender === g
                            ? "bg-brand-blue border-brand-blue text-white shadow-sm"
                            : "border-gray-200 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {g === "male"
                          ? t("admission_page.lbl_gender_male")
                          : g === "female"
                          ? t("admission_page.lbl_gender_female")
                          : t("admission_page.lbl_gender_other")}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Parent Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_parent_name")}
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="E.g. Tek Bahadur Rokaya"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all"
                  />
                </div>

                {/* Contact Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_parent_phone")}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="E.g. 9866167777"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all"
                  />
                </div>

                {/* Parent Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_parent_email")}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.g. example@gmail.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all"
                  />
                </div>

                {/* Previous School */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                    {t("admission_page.lbl_prev_school")}
                  </label>
                  <input
                    type="text"
                    value={prevSchool}
                    onChange={(e) => setPrevSchool(e.target.value)}
                    placeholder="E.g. Salyan Public School, Class 3"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                  {t("admission_page.lbl_address")}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="E.g. Devasthal, Bangad Kupinde Ward 1, Salyan"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none transition-all"
                />
              </div>

              {/* Message Comments */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
                  {t("admission_page.lbl_message")}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Specify any details like hostel requirements, transport route, or sibling details..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 outline-none resize-none transition-all"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-brand-blue hover:bg-brand-blue/95 text-white font-sans font-bold text-sm sm:text-base rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                id="admission-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
                    <span>{t("admission_page.btn_submitting")}</span>
                  </>
                ) : (
                  <span>{t("admission_page.btn_submit")}</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
