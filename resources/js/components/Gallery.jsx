import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, X, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import AnimatedContent from './AnimatedContent';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 7: Cinematic Photo Gallery (White, Red & Gold)
 * Masonry-inspired layout with featured poster, hover zoom + crimson overlay, and Lightbox.
 */
export default function Gallery() {
  const sectionRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const { isTamil } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-card', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.3em] text-[#D71920]">
              {isTamil ? 'காட்சித் தொகுப்பு' : 'VISUAL ARCHIVE'}
            </p>
            <h2 className="font-display mt-2 text-3xl font-black uppercase tracking-wider text-[#8B0000] sm:text-5xl">
              {isTamil ? (
                <>
                  போஸ்டர் <span className="text-[#D49B00]">காட்சியகம்</span>
                </>
              ) : (
                <>
                  POSTER <span className="text-[#D49B00]">GALLERY</span>
                </>
              )}
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium text-[#4A1C1C]">
            {isTamil
              ? 'தேர்ந்தெடுக்கப்பட்ட TVK டிஜிட்டல் போஸ்டர்கள். முழு அளவில் காண எந்தப் படத்தையும் கிளிக் செய்யவும்.'
              : 'Curated TVK digital posters and campaign visuals. Click any frame to inspect in full lightbox view.'}
          </p>
        </div>

        {/* Masonry-Inspired Grid */}
        <AnimatedContent
          distance={60}
          direction="vertical"
          duration={0.75}
          stagger={0.08}
          threshold={0.1}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[250px]"
        >
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass = item.featured
              ? 'lg:row-span-2'
              : '';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className={`gallery-card group relative min-h-[250px] overflow-hidden rounded-2xl border-2 border-[#D71920]/25 bg-[#FFFDF8] text-left shadow-[0_10px_30px_rgba(139,0,0,0.08)] focus-visible:outline-[#D71920] ${spanClass}`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                    item.imagePosition || 'object-top'
                  }`}
                />

                {/* Bottom subtle caption strip */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#8B0000]/90 via-[#8B0000]/45 to-transparent p-4 pt-10">
                  <span className="inline-block rounded-full bg-[#FFD600] px-2.5 py-0.5 font-display text-[10px] font-black uppercase tracking-[0.16em] text-[#8B0000]">
                    {item.category}
                  </span>
                  <h3 className="font-display mt-1.5 text-base font-extrabold text-white">
                    {item.title}
                  </h3>
                </div>

                {/* Hover Red Overlay + View Icon */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#D71920]/80 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FFD600] bg-white text-[#D71920] shadow-lg">
                    <Eye className="h-5 w-5" />
                  </div>
                  <span className="mt-3 font-display text-xs font-black uppercase tracking-[0.2em] text-[#FFD600]">
                    View Frame
                  </span>
                </div>
              </motion.button>
            );
          })}
        </AnimatedContent>
      </div>

      {/* Framer Motion Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border-2 border-[#FFD600] bg-white p-5 shadow-[0_30px_90px_rgba(215,25,32,0.35)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D71920]/30 bg-white text-[#8B0000] shadow transition-colors hover:bg-[#D71920] hover:text-white"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#FFFDF8]">
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-[#D71920]">
                    {activeItem.category}
                  </span>
                  <h4 className="font-display text-lg font-black text-[#8B0000]">
                    {activeItem.title}
                  </h4>
                  <p className="text-xs text-[#4A1C1C]">{activeItem.caption}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeItem.imageUrl}
                    download={`${activeItem.id}.jpg`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#D49B00] bg-tvk-yellow-gradient px-4 font-display text-[11px] font-black uppercase tracking-wider text-[#8B0000] shadow transition-transform hover:scale-105"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Save</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D71920]/30 bg-[#FFFDF8] text-[#8B0000] transition-colors hover:bg-[#D71920] hover:text-white"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D71920]/30 bg-[#FFFDF8] text-[#8B0000] transition-colors hover:bg-[#D71920] hover:text-white"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
