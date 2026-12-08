import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowRight, X, BookOpen, CheckCircle2 } from 'lucide-react';
import { BLOG_POSTS } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

const CATEGORIES = ['All', 'Vision', 'Community', 'Youth & Education', 'Heritage & Culture'];

/**
 * Blog Page / Section (White, Red & Gold Editorial Layout)
 * Includes Featured Split Story Banner, category filtering, and an interactive Article Reader Modal.
 */
export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const { isTamil } = useLanguage();

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  return (
    <section
      id="blog"
      className="relative min-h-[75vh] overflow-hidden bg-white pt-28 pb-24 sm:pt-32 sm:pb-32"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 12% 20%, rgba(255, 214, 0, 0.14) 0%, transparent 45%), radial-gradient(circle at 88% 80%, rgba(215, 25, 32, 0.08) 0%, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D71920]/30 bg-white px-4 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#D71920]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{isTamil ? 'கட்டுரைகள் & செய்திகள்' : 'EDITORIAL & STORIES'}</span>
            </span>
            <h1 className="font-display mt-3 text-3xl font-black uppercase tracking-wider text-[#8B0000] sm:text-5xl">
              {isTamil ? (
                <>
                  TVK <span className="text-[#D49B00]">வலைப்பதிவு</span>
                </>
              ) : (
                <>
                  TVK <span className="text-[#D49B00]">BLOG</span>
                </>
              )}
            </h1>
            <p className="font-tamil mt-2 text-base font-medium text-[#4A1C1C]">
              மக்கள் நலன், கல்வி மற்றும் சமூக முன்னேற்றம் குறித்த கட்டுரைகள்
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'border-2 border-[#D49B00] bg-tvk-yellow-gradient text-[#8B0000] shadow-md'
                      : 'border border-[#D71920]/25 bg-white text-[#4A1C1C] hover:border-[#D71920] hover:text-[#D71920]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Split Banner */}
        {activeCategory === 'All' && featuredPost && (
          <div className="mb-12 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border-2 border-[#FFD600] bg-white p-5 shadow-[0_18px_50px_rgba(139,0,0,0.1)] lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#D71920]/20">
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.title}
                  className={`h-full w-full object-cover ${featuredPost.imagePosition || 'object-top'}`}
                />
                <span className="absolute left-4 top-4 rounded-full bg-tvk-red-gradient px-3.5 py-1 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD600]">
                  FEATURED STORY
                </span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 text-xs font-bold text-[#D71920]">
                <span>{featuredPost.category}</span>
                <span>•</span>
                <span>{featuredPost.date}</span>
                <span>•</span>
                <span>{featuredPost.readTime}</span>
              </div>
              <h2 className="font-display mt-3 text-2xl font-black text-[#8B0000] sm:text-3xl">
                {featuredPost.title}
              </h2>
              <p className="font-tamil mt-1.5 text-base font-bold text-[#B8860B]">
                {featuredPost.tamilTitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#3D1C1C] sm:text-base">
                {featuredPost.excerpt}
              </p>
              <button
                type="button"
                onClick={() => setSelectedPost(featuredPost)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-tvk-red-gradient px-6 py-3 font-display text-xs font-black uppercase tracking-[0.18em] text-[#FFD600] shadow-md transition-transform hover:scale-105"
              >
                <span>Read Featured Story</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="group flex flex-col overflow-hidden rounded-2xl border-2 border-[#D71920]/20 bg-white shadow-[0_12px_35px_rgba(139,0,0,0.08)] transition-colors hover:border-[#FFD600]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFFDF8]">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    post.imagePosition || 'object-top'
                  }`}
                />
                <span className="absolute left-4 top-4 rounded-full border border-[#FFD600] bg-[#8B0000]/90 px-3 py-1 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[#FFD600]">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-4 text-xs font-semibold text-[#6B3A3A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#D71920]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#D49B00]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-xl font-black leading-snug text-[#8B0000] transition-colors group-hover:text-[#D71920]">
                    {post.title}
                  </h2>
                  <p className="font-tamil mt-1 text-sm font-bold text-[#B8860B]">
                    {post.tamilTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3D1C1C]">
                    {post.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-[#D71920]/30 bg-[#FFFDF8] px-5 py-2.5 font-display text-xs font-black uppercase tracking-[0.16em] text-[#D71920] transition-colors hover:bg-[#D71920] hover:text-[#FFD600]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedPost(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPost.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-[#FFD600] bg-white p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="sticky float-right top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D71920]/30 bg-white text-[#8B0000] shadow hover:bg-[#D71920] hover:text-white"
                aria-label="Close article"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-block rounded-full bg-tvk-yellow-gradient px-3.5 py-1 font-display text-[10px] font-black uppercase tracking-[0.2em] text-[#8B0000]">
                {selectedPost.category}
              </span>

              <h2 className="font-display mt-4 text-2xl font-black text-[#8B0000] sm:text-3xl">
                {selectedPost.title}
              </h2>
              <p className="font-tamil mt-1.5 text-base font-bold text-[#D71920]">
                {selectedPost.tamilTitle}
              </p>

              <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-[#6B3A3A]">
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#D71920]/20 bg-[#FFFDF8]">
                <img
                  src={selectedPost.imageUrl}
                  alt={selectedPost.title}
                  className={`h-full w-full object-cover ${selectedPost.imagePosition || 'object-top'}`}
                />
              </div>

              {selectedPost.pullQuote && (
                <blockquote className="font-tamil mt-6 rounded-2xl border-l-4 border-[#D71920] bg-[#FFFDF8] p-4 text-base font-bold text-[#8B0000]">
                  “{selectedPost.pullQuote}”
                </blockquote>
              )}

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#2D1010]">
                {selectedPost.content.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              {selectedPost.takeaways && (
                <div className="mt-7 rounded-2xl border border-[#FFD600] bg-[#FFFDF8] p-5">
                  <p className="font-display text-xs font-black uppercase tracking-[0.2em] text-[#8B0000]">
                    KEY TAKEAWAYS
                  </p>
                  <ul className="mt-3 space-y-2">
                    {selectedPost.takeaways.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#3D1C1C]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D71920]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
