import { useEffect, useState } from 'react';
import { Calendar, Clock, ArrowRight, X, Check } from 'lucide-react';
import { BLOG_POSTS } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

const CATEGORIES = [
  { id: 'All', ta: 'அனைத்தும்' },
  { id: 'Ideology', ta: 'கொள்கை' },
  { id: 'Education', ta: 'கல்வி' },
  { id: 'Welfare', ta: 'மக்கள் நலன்' },
  { id: 'Heritage', ta: 'வரலாறு' },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const { isTamil } = useLanguage();

  useEffect(() => {
    if (!selectedPost) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPost]);

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const visiblePosts =
    showAll || activeCategory !== 'All' ? filteredPosts : filteredPosts.slice(0, 6);

  return (
    <section
      id="blog"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Header & Category Filter */}
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                {isTamil ? 'செய்திகள் & கட்டுரைகள்' : 'News & Perspectives'}
              </p>
              <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                {isTamil ? 'கழகச் செய்திகள் மற்றும் பதிவுகள்' : 'Movement Updates & Articles'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-md px-3.5 py-1.5 font-tamil text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#C8102E] text-white shadow-sm'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:border-[#C8102E] hover:text-[#C8102E]'
                    }`}
                  >
                    {isTamil ? cat.ta : cat.id}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Featured Story — Full Uncropped Magazine-Cover Mount */}
        {activeCategory === 'All' && featuredPost && (
          <Reveal variant="up" delay={80}>
            <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-neutral-200 bg-white p-5 sm:mt-10 sm:p-8 lg:grid-cols-12">
              <div className="pr-2.5 pb-2.5 sm:pr-0 sm:pb-0 lg:col-span-4">
                <div className="group relative mx-auto max-w-[300px]">
                  <div
                    className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border-2 border-[#C8102E] transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5"
                    aria-hidden="true"
                  />
                  <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm">
                    <img
                      src={featuredPost.imageUrl}
                      alt={isTamil ? featuredPost.tamilTitle : featuredPost.title}
                      className="block h-auto w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-neutral-500">
                  <span className="rounded bg-[#FACC15] px-2.5 py-0.5 font-tamil font-bold text-neutral-900">
                    {isTamil ? featuredPost.tamilCategory : featuredPost.category}
                  </span>
                  <span className="font-tamil">
                    {isTamil ? featuredPost.tamilDate : featuredPost.date}
                  </span>
                  <span>•</span>
                  <span className="font-tamil">
                    {isTamil ? featuredPost.tamilReadTime : featuredPost.readTime}
                  </span>
                </div>
                <h3 className="font-tamil mt-3 text-xl font-extrabold text-neutral-900 sm:text-3xl">
                  {isTamil ? featuredPost.tamilTitle : featuredPost.title}
                </h3>
                <p className="font-tamil mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {isTamil ? featuredPost.tamilExcerpt : featuredPost.excerpt}
                </p>
                <blockquote className="mt-5 border-l-4 border-[#C8102E] pl-4 font-tamil text-sm font-semibold text-neutral-800">
                  “{isTamil ? featuredPost.tamilPullQuote : featuredPost.pullQuote}”
                </blockquote>
                <button
                  type="button"
                  onClick={() => setSelectedPost(featuredPost)}
                  className="tvk-btn-sheen group mt-6 inline-flex items-center gap-2 rounded-md bg-[#C8102E] px-5 py-2.5 font-tamil text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#990D23]"
                >
                  <span>{isTamil ? 'முழு கட்டுரையைப் படிக்க' : 'Read Full Article'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </Reveal>
        )}

        {/* Article Grid — Full Uncropped Portrait Frames */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post, idx) => (
            <Reveal key={post.id} variant="up" delay={(idx % 3) * 80} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8102E] hover:shadow-lg">
                <div className="bg-white p-3 pb-0">
                  <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                    <img
                      src={post.imageUrl}
                      alt={isTamil ? post.tamilTitle : post.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-neutral-500">
                      <span className="font-tamil font-bold text-[#C8102E]">
                        {isTamil ? post.tamilCategory : post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-tamil">
                        <Calendar className="h-3 w-3" />
                        {isTamil ? post.tamilDate : post.date}
                      </span>
                      <span className="inline-flex items-center gap-1 font-tamil">
                        <Clock className="h-3 w-3" />
                        {isTamil ? post.tamilReadTime : post.readTime}
                      </span>
                    </div>

                    <h3 className="font-tamil mt-2.5 text-base font-bold leading-snug text-neutral-900">
                      {isTamil ? post.tamilTitle : post.title}
                    </h3>

                    <p className="font-tamil mt-2 text-sm leading-relaxed text-neutral-600">
                      {isTamil ? post.tamilExcerpt : post.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="group/btn mt-5 inline-flex items-center gap-1.5 self-start font-tamil text-xs font-bold text-[#C8102E] hover:underline"
                  >
                    <span>{isTamil ? 'மேலும் படிக்க' : 'Read More'}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Toggle to view all 18 full-length articles */}
        {activeCategory === 'All' && filteredPosts.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-6 py-3 font-tamil text-sm font-bold text-neutral-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8102E] hover:text-[#C8102E]"
            >
              <span>
                {showAll
                  ? isTamil
                    ? 'குறைவான கட்டுரைகளைக் காட்டு'
                    : 'Show Fewer Articles'
                  : isTamil
                    ? `அனைத்து ${filteredPosts.length} கட்டுரைகளையும் காண்க`
                    : `View All ${filteredPosts.length} Articles`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Clean Article Reader Modal — Smooth Entrance & Full Uncropped Poster */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedPost(null)}
          role="dialog"
          aria-modal="true"
          aria-label={isTamil ? selectedPost.tamilTitle : selectedPost.title}
        >
          <div
            className="tvk-modal-in relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100"
              aria-label="Close article"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded bg-[#FACC15] px-2.5 py-0.5 font-tamil text-xs font-bold text-neutral-900">
              {isTamil ? selectedPost.tamilCategory : selectedPost.category}
            </span>

            <h3 className="font-tamil mt-3 pr-10 text-xl font-extrabold text-neutral-900 sm:text-2xl">
              {isTamil ? selectedPost.tamilTitle : selectedPost.title}
            </h3>

            <div className="mt-5 flex justify-center rounded-xl border border-neutral-200 bg-white p-3">
              <img
                src={selectedPost.imageUrl}
                alt={isTamil ? selectedPost.tamilTitle : selectedPost.title}
                className="max-h-[440px] w-auto rounded-lg object-contain"
              />
            </div>

            {(isTamil ? selectedPost.tamilPullQuote : selectedPost.pullQuote) && (
              <blockquote className="my-5 border-l-4 border-[#C8102E] pl-4 font-tamil text-sm font-bold text-neutral-800 sm:text-base">
                “{isTamil ? selectedPost.tamilPullQuote : selectedPost.pullQuote}”
              </blockquote>
            )}

            <div className="space-y-3.5 font-tamil text-sm leading-relaxed text-neutral-700 sm:text-base">
              {(isTamil ? selectedPost.tamilContent : selectedPost.content).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {(isTamil ? selectedPost.tamilTakeaways : selectedPost.takeaways) && (
              <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-4">
                <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                  {isTamil ? 'முக்கிய அம்சங்கள்' : 'Key Points'}
                </p>
                <ul className="mt-3 space-y-2">
                  {(isTamil ? selectedPost.tamilTakeaways : selectedPost.takeaways).map(
                    (point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 font-tamil text-sm text-neutral-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" />
                        <span>{point}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
