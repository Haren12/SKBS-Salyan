import React, { useState, useEffect } from "react";
import { useTranslation } from "../TranslationContext";
import { INITIAL_NEWS } from "../data";
import { NewsPost, PostCategory } from "../types";
import { Calendar, BellRing, Settings, Plus, BookOpen, Clock, Tag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function NewsPage() {
  const { t, language } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<"all" | PostCategory>("all");
  const [posts, setPosts] = useState<NewsPost[]>([]);

  // Backoffice admin pane toggle
  const [adminPaneOpen, setAdminPaneOpen] = useState(false);

  // Form states for new post
  const [postTitle, setPostTitle] = useState("");
  const [postTitleNe, setPostTitleNe] = useState("");
  const [postCategory, setPostCategory] = useState<PostCategory>("notice");
  const [postDate, setPostDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [postSummary, setPostSummary] = useState("");
  const [postSummaryNe, setPostSummaryNe] = useState("");
  const [postContent, setPostContent] = useState("");
  const [postContentNe, setPostContentNe] = useState("");

  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  // Load posts from state/localStorage
  useEffect(() => {
    const loadPosts = () => {
      try {
        const localRaw = localStorage.getItem("skbs_news");
        if (localRaw) {
          const parsed = JSON.parse(localRaw);
          setPosts(parsed);
        } else {
          setPosts(INITIAL_NEWS);
          localStorage.setItem("skbs_news", JSON.stringify(INITIAL_NEWS));
        }
      } catch (err) {
        console.error("Failed to parse news from localStorage", err);
        setPosts(INITIAL_NEWS);
      }
    };
    loadPosts();
  }, []);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess(false);

    // Validation
    if (!postTitle.trim() || !postSummary.trim() || !postContent.trim()) {
      setFormError("Please fill out English fields correctly.");
      return;
    }

    const newPost: NewsPost = {
      id: "news_" + Date.now(),
      title: postTitle,
      titleNe: postTitleNe.trim() || postTitle, // Fallback to English if empty
      category: postCategory,
      date: postDate,
      summary: postSummary,
      summaryNe: postSummaryNe.trim() || postSummary,
      content: postContent,
      contentNe: postContentNe.trim() || postContent,
      isCustom: true
    };

    const updated = [newPost, ...posts];
    setPosts(updated);
    try {
      localStorage.setItem("skbs_news", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    setFormSuccess(true);

    // Clear form
    setPostTitle("");
    setPostTitleNe("");
    setPostSummary("");
    setPostSummaryNe("");
    setPostContent("");
    setPostContentNe("");

    setTimeout(() => {
      setFormSuccess(false);
      setAdminPaneOpen(false);
    }, 2000);
  };

  const filteredPosts = selectedCategory === "all"
    ? posts
    : posts.filter(p => p.category === selectedCategory);

  const getCategoryBadgeColor = (cat: PostCategory) => {
    switch (cat) {
      case "notice":
        return "bg-rose-50 border-rose-200 text-rose-700";
      case "event":
        return "bg-amber-50 border-amber-200 text-amber-700";
      case "news":
        return "bg-sky-50 border-sky-200 text-sky-700";
    }
  };

  const getCategoryLabel = (cat: PostCategory) => {
    switch (cat) {
      case "notice":
        return t("news_events.badge_notice");
      case "event":
        return t("news_events.badge_event");
      case "news":
        return t("news_events.badge_news");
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
            {t("news_events.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base text-gray-200 mt-2 max-w-2xl mx-auto"
          >
            {t("news_events.subtitle")}
          </motion.p>
        </div>
      </section>

      {/* Main Container */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Controls Bar (Filter + Admin button) */}
          <div className="flex flex-col md:flex-row md:justify-between items-center gap-6 mb-12 border-b border-gray-100 pb-8">
            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: t("news_events.tab_all") },
                { id: "notice", label: t("news_events.tab_notices") },
                { id: "event", label: t("news_events.tab_notices") === "Official Notices" ? "Upcoming Events" : "आगामी कार्यक्रम" },
                { id: "news", label: t("news_events.tab_notices") === "Official Notices" ? "School News" : "विद्यालयका समाचार" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id as any)}
                  className={`px-4.5 py-2 rounded-xl text-sm font-semibold transition-all-custom cursor-pointer ${
                    selectedCategory === tab.id
                      ? "bg-brand-blue text-white shadow-md"
                      : "bg-brand-light text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {tab.id === "notice" ? t("news_events.badge_notice") : tab.id === "event" ? t("news_events.badge_event") : tab.id === "news" ? t("news_events.badge_news") : t("news_events.tab_all")}
                </button>
              ))}
            </div>

            {/* Backoffice CMS Simulator Trigger */}
            <button
              onClick={() => setAdminPaneOpen(!adminPaneOpen)}
              id="cms-admin-trigger"
              className="flex items-center gap-2 px-5 py-2.5 bg-brand-gold hover:bg-brand-gold/90 text-brand-dark rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm hover:shadow transition-all cursor-pointer border border-brand-gold"
            >
              <Settings size={15} />
              <span>{t("news_events.manage_btn_add")}</span>
            </button>
          </div>

          {/* Admin Backoffice simulation form drawer */}
          <AnimatePresence>
            {adminPaneOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-12"
              >
                <div className="p-6 sm:p-10 bg-brand-light border border-brand-blue/15 rounded-3xl space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display font-bold text-lg text-brand-blue">
                        {t("news_events.manage_title")}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {t("news_events.manage_desc")}
                      </p>
                    </div>
                    <button
                      onClick={() => setAdminPaneOpen(false)}
                      className="text-xs font-bold text-gray-500 hover:text-brand-blue"
                    >
                      Close Form
                    </button>
                  </div>

                  {/* Feedbacks */}
                  {formSuccess && (
                    <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-sm font-semibold">
                      {t("news_events.post_success")}
                    </div>
                  )}
                  {formError && (
                    <div className="p-4 bg-rose-50 text-rose-800 rounded-xl border border-rose-200 text-sm font-semibold">
                      {formError}
                    </div>
                  )}

                  {/* Main Form */}
                  <form onSubmit={handleCreatePost} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* English Title */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Post Title (English) *</label>
                      <input
                        type="text"
                        required
                        value={postTitle}
                        onChange={(e) => setPostTitle(e.target.value)}
                        placeholder="E.g. Sports Day Celebration 2026"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none transition-all"
                      />
                    </div>

                    {/* Nepali Title */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Post Title (Nepali / नेपाली)</label>
                      <input
                        type="text"
                        value={postTitleNe}
                        onChange={(e) => setPostTitleNe(e.target.value)}
                        placeholder="उदा: खेलकुद उत्सव समारोह २०२६"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none transition-all"
                      />
                    </div>

                    {/* Category Selector */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Post Category *</label>
                      <select
                        value={postCategory}
                        onChange={(e) => setPostCategory(e.target.value as PostCategory)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none transition-all"
                      >
                        <option value="notice">Official Notice</option>
                        <option value="event">Upcoming Event</option>
                        <option value="news">School News</option>
                      </select>
                    </div>

                    {/* Date picker */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Publish Date *</label>
                      <input
                        type="date"
                        required
                        value={postDate}
                        onChange={(e) => setPostDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none transition-all"
                      />
                    </div>

                    {/* Short Summary English */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Short Summary (English) *</label>
                      <input
                        type="text"
                        required
                        value={postSummary}
                        onChange={(e) => setPostSummary(e.target.value)}
                        placeholder="E.g. A brief overview displayed in the feed."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none transition-all"
                      />
                    </div>

                    {/* Short Summary Nepali */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 block">Short Summary (Nepali / नेपाली)</label>
                      <input
                        type="text"
                        value={postSummaryNe}
                        onChange={(e) => setPostSummaryNe(e.target.value)}
                        placeholder="उदा: मुख्य मुख्य कुराहरूको छोटो जानकारी।"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none transition-all"
                      />
                    </div>

                    {/* Full content English */}
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-xs font-bold text-gray-700 block">Full Post Body Content (English) *</label>
                      <textarea
                        rows={4}
                        required
                        value={postContent}
                        onChange={(e) => setPostContent(e.target.value)}
                        placeholder="Write details of the event or notice..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none resize-none transition-all"
                      />
                    </div>

                    {/* Full content Nepali */}
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-xs font-bold text-gray-700 block">Full Post Body Content (Nepali / नेपाली)</label>
                      <textarea
                        rows={4}
                        value={postContentNe}
                        onChange={(e) => setPostContentNe(e.target.value)}
                        placeholder="घटना वा सूचनाको विस्तृत नेपाली विवरण..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:border-brand-blue outline-none resize-none transition-all"
                      />
                    </div>

                    {/* Submit post */}
                    <div className="md:col-span-2 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-brand-blue text-white rounded-xl text-sm font-bold shadow hover:bg-brand-blue/90 cursor-pointer"
                        id="cms-publish-btn"
                      >
                        {t("news_events.btn_publish")}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* News Feed Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Feed List (Columns span 8) */}
            <div className="lg:col-span-8 space-y-10">
              <AnimatePresence mode="popLayout">
                {filteredPosts.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-8 text-center bg-brand-light rounded-3xl border border-gray-100"
                  >
                    <BookOpen size={36} className="text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-medium text-gray-500">{t("news_events.no_items")}</p>
                  </motion.div>
                ) : (
                  filteredPosts.map((post) => (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      key={post.id}
                      className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                    >
                      {post.isCustom && (
                        <div className="absolute top-0 right-0 bg-brand-gold text-brand-dark px-3 py-1 rounded-bl-xl text-[10px] font-black uppercase tracking-wider">
                          New Post
                        </div>
                      )}

                      {/* Header row */}
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getCategoryBadgeColor(post.category)}`}>
                          {getCategoryLabel(post.category)}
                        </span>
                        <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                          <Calendar size={13} className="text-brand-gold shrink-0" />
                          <span>{post.date}</span>
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-display font-bold text-xl md:text-2xl text-brand-blue tracking-tight leading-snug">
                        {language === "en" ? post.title : post.titleNe}
                      </h3>

                      {/* Summary */}
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed mt-3">
                        {language === "en" ? post.summary : post.summaryNe}
                      </p>

                      {/* Full Body expandable section */}
                      <div className="mt-5 pt-5 border-t border-gray-50 space-y-4">
                        <p className="text-xs font-bold text-brand-blue uppercase tracking-widest flex items-center gap-1">
                          <BookOpen size={13} className="text-brand-gold" />
                          <span>Full details / पूर्ण विवरण</span>
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed font-sans bg-brand-light/50 p-4 rounded-xl border border-brand-blue/5">
                          {language === "en" ? post.content : post.contentNe}
                        </p>
                      </div>
                    </motion.article>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Right Sidebar notice board bulletin (Columns span 4) */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Notice Bulletin Box */}
              <div className="p-6 sm:p-8 rounded-3xl bg-brand-blue text-white hero-gradient border border-brand-gold/20 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full -mr-12 -mt-12" />

                <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/25 text-brand-gold flex items-center justify-center shrink-0 shadow">
                    <BellRing size={18} className="animate-subtle-wave" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-brand-gold tracking-tight">
                      Notice Bulletin Board
                    </h3>
                    <p className="text-[10px] uppercase text-gray-300 font-semibold tracking-wider">Urgent School Feeds</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {posts.filter(p => p.category === "notice").slice(0, 3).map((notice) => (
                    <div key={notice.id} className="space-y-1.5 group border-b border-white/5 pb-4 last:border-none last:pb-0">
                      <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider block">
                        {notice.date}
                      </span>
                      <h4 className="font-display font-bold text-sm text-white group-hover:text-brand-gold transition-colors leading-snug">
                        {language === "en" ? notice.title : notice.titleNe}
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">
                        {language === "en" ? notice.summary : notice.summaryNe}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Salyan Local School Hours Box */}
              <div className="p-6 sm:p-8 rounded-3xl bg-brand-light border border-gray-100 shadow-md space-y-4">
                <h3 className="font-display font-bold text-brand-blue text-base border-b border-gray-100 pb-3 uppercase tracking-wider">
                  Academic Calendar Notes
                </h3>
                <ul className="space-y-3.5 text-xs font-semibold text-gray-700">
                  <li className="flex justify-between">
                    <span>Assembly Time:</span>
                    <span className="text-brand-blue">9:45 AM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Regular Class Hours:</span>
                    <span className="text-brand-blue">10:00 AM - 4:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Session:</span>
                    <span className="text-brand-blue">Baisakh - Chaitra</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Holiday Rules:</span>
                    <span className="text-brand-blue">Government list + Local</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
