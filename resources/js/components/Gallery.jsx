import { useEffect, useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

const MASONRY_COLUMNS = [
  ['gallery-12', 'gallery-4', 'gallery-15', 'gallery-9', 'gallery-18', 'gallery-2'],
  ['gallery-11', 'gallery-13', 'gallery-3', 'gallery-19', 'gallery-7', 'gallery-10'],
  ['gallery-14', 'gallery-5', 'gallery-16', 'gallery-8', 'gallery-17', 'gallery-6'],
];

const GALLERY_FILTERS = [
  { id: 'All', en: 'All Posters', ta: 'அனைத்து படங்கள்', match: () => true },
  {
    id: 'Movement',
    en: 'Movement & Vision',
    ta: 'இயக்கம் & இலக்கு',
    match: (item) => ['Movement', 'Vision', 'Ideology', 'Party Flag'].includes(item.category),
  },
  {
    id: 'Public',
    en: 'Campaign & Public',
    ta: 'பிரச்சாரம் & மக்கள்',
    match: (item) => ['Campaign', 'Public Meet', 'Conference', 'Ground Work', 'Outreach', 'Artwork'].includes(item.category),
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const { isTamil } = useLanguage();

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
  const featuredItem = GALLERY_ITEMS[0];
  const itemById = Object.fromEntries(
    GALLERY_ITEMS.map((item, index) => [item.id, { item, index }])
  );

  const currentFilterObj =
    GALLERY_FILTERS.find((f) => f.id === activeFilter) || GALLERY_FILTERS[0];
  const filteredEntries = GALLERY_ITEMS.map((item, index) => ({ item, index })).filter(
    ({ item }) => currentFilterObj.match(item)
  );

  const renderPosterCard = (item, index, delayMs = 0) => (
    <Reveal key={item.id} variant="up" delay={delayMs}>
      <button
        type="button"
        onClick={() => setSelectedIndex(index)}
        className="group flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2.5 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8102E] hover:shadow-lg focus-visible:outline-[#C8102E]"
      >
        {/* 100% Full Uncropped Image */}
        <div className="relative w-full overflow-hidden rounded-xl bg-white">
          <img
            src={item.imageUrl}
            alt={isTamil ? item.tamilTitle : item.title}
            loading="lazy"
            className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-neutral-900 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
            <Eye className="h-4 w-4" />
          </span>
        </div>

        {/* Clean Non-Overlapping Caption Below Image */}
        <div className="flex items-center justify-between gap-2 px-1.5 pt-3 pb-1">
          <div className="min-w-0">
            <h3 className="font-tamil truncate text-sm font-bold text-neutral-900">
              {isTamil ? item.tamilTitle : item.title}
            </h3>
            <p className="font-tamil truncate text-xs text-neutral-500">
              {isTamil ? item.tamilCaption : item.caption}
            </p>
          </div>
          <span className="shrink-0 rounded bg-[#FACC15] px-2 py-0.5 font-tamil text-[10px] font-bold text-neutral-900">
            {isTamil ? item.tamilCategory : item.category}
          </span>
        </div>
      </button>
    </Reveal>
  );

  return (
    <section
      id="gallery"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Heading & Filter Tabs */}
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                {isTamil ? 'புகைப்படத் தொகுப்பு' : 'Photo Archive'}
              </p>
              <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                {isTamil ? 'கழகப் படங்கள் மற்றும் போஸ்டர்கள்' : 'Campaign & Movement Gallery'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-md px-3.5 py-1.5 font-tamil text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#C8102E] text-white shadow-sm'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:border-[#C8102E] hover:text-[#C8102E]'
                    }`}
                  >
                    {isTamil ? filter.ta : filter.en}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Featured Exhibition Spotlight (Shown in All Posters View) */}
        {activeFilter === 'All' && featuredItem && (
          <Reveal variant="up" delay={80}>
            <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8 lg:grid-cols-12">
              <div className="px-2.5 sm:px-0 lg:col-span-5">
                <div className="group relative mx-auto max-w-[340px]">
                  <div
                    className="pointer-events-none absolute -left-2.5 -top-2.5 h-16 w-16 rounded-tl-2xl border-l-4 border-t-4 border-[#C8102E]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-16 w-16 rounded-br-2xl border-b-4 border-r-4 border-[#FACC15]"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(0)}
                    className="relative block w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-md shadow-neutral-900/5 focus-visible:outline-[#C8102E]"
                  >
                    <img
                      src={featuredItem.imageUrl}
                      alt={isTamil ? featuredItem.tamilTitle : featuredItem.title}
                      className="block h-auto w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="inline-block rounded bg-[#FACC15] px-2.5 py-0.5 font-tamil text-xs font-bold text-neutral-900">
                  {isTamil ? 'சிறப்புப் போஸ்டர்' : 'Featured Poster'}
                </span>
                <h3 className="font-tamil mt-3 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                  {isTamil ? featuredItem.tamilTitle : featuredItem.title}
                </h3>
                <p className="font-tamil mt-3 text-base leading-relaxed text-neutral-700">
                  {isTamil ? featuredItem.tamilCaption : featuredItem.caption}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(0)}
                    className="tvk-btn-sheen inline-flex items-center gap-2 rounded-md bg-[#C8102E] px-5 py-2.5 font-tamil text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#990D23]"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{isTamil ? 'முழு அளவில் காண்க' : 'View Full Size'}</span>
                  </button>
                  <a
                    href={featuredItem.imageUrl}
                    download={`${featuredItem.id}.jpg`}
                    className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 font-tamil text-xs font-bold text-neutral-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8102E] hover:text-[#C8102E]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{isTamil ? 'பதிவிறக்கம்' : 'Download Poster'}</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Balanced 3-Column Masonry Wall (All) or Filtered Masonry Columns */}
        {activeFilter === 'All' ? (
          <div className="mt-8 grid grid-cols-1 items-start gap-6 md:grid-cols-3">
            {MASONRY_COLUMNS.map((colIds, colIndex) => (
              <div key={colIndex} className="flex flex-col gap-6">
                {colIds.map((id, rowIdx) => {
                  const entry = itemById[id];
                  if (!entry) return null;
                  return renderPosterCard(entry.item, entry.index, colIndex * 80 + rowIdx * 40);
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEntries.map(({ item, index }, i) =>
              renderPosterCard(item, index, (i % 3) * 70)
            )}
          </div>
        )}
      </div>

      {/* Full-View Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={isTamil ? activeItem.tamilTitle : activeItem.title}
        >
          <div
            className="tvk-modal-in relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-100"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
              <img
                src={activeItem.imageUrl}
                alt={isTamil ? activeItem.tamilTitle : activeItem.title}
                className="max-h-[64vh] w-auto rounded-lg object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-4">
              <div>
                <span className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                  {isTamil ? activeItem.tamilCategory : activeItem.category}
                </span>
                <h4 className="font-tamil text-lg font-bold text-neutral-900">
                  {isTamil ? activeItem.tamilTitle : activeItem.title}
                </h4>
                <p className="font-tamil text-xs text-neutral-600">
                  {isTamil ? activeItem.tamilCaption : activeItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeItem.imageUrl}
                  download={`${activeItem.id}.jpg`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#FACC15] px-4 text-xs font-bold text-neutral-900 hover:bg-[#EAB308]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{isTamil ? 'சேமி' : 'Save'}</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-100"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-100"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
