import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Sparkles } from 'lucide-react';
import {
  HERITAGE_PILLARS,
  JOURNEY_MILESTONES,
  POSTER_FAQ,
} from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import AnimatedContent from './AnimatedContent';

/**
 * Split-Image Heritage Showcase, Journey Milestones & Bilingual FAQ
 * Alternates Left/Right split-screen cards in White, Red & Gold.
 */
export default function HeritageSplit() {
  const [openFaq, setOpenFaq] = useState(0);
  const { isTamil } = useLanguage();

  return (
    <section
      id="heritage-split"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D71920]/30 bg-[#FFFDF8] px-4 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#D71920]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>VISUAL STORYTELLING</span>
          </span>
          <h2 className="font-display mt-3 text-3xl font-black uppercase tracking-wider text-[#8B0000] sm:text-5xl">
            PILLARS &amp; <span className="text-[#D49B00]">HERITAGE</span>
          </h2>
          <p className="font-tamil mx-auto mt-3 max-w-2xl text-base font-medium text-[#4A1C1C]">
            தமிழகத்தின் பண்பாடு, கல்வி மற்றும் மக்கள் நலன் சார்ந்த முக்கியத் தூண்கள்
          </p>
        </div>

        {/* Alternating Split-Image Pillars */}
        <div className="space-y-16">
          {HERITAGE_PILLARS.map((pillar, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={pillar.id}
                className="grid grid-cols-1 items-center gap-8 rounded-3xl border-2 border-[#D71920]/20 bg-[#FFFDF8] p-6 shadow-[0_14px_40px_rgba(139,0,0,0.06)] lg:grid-cols-12 lg:p-10"
              >
                {/* Image Half */}
                <div
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative overflow-hidden rounded-2xl border-2 border-[#FFD600] bg-white p-1.5 shadow-lg">
                    <img
                      src={pillar.imageUrl}
                      alt={pillar.title}
                      loading="lazy"
                      className={`aspect-[4/3] w-full rounded-xl object-cover ${pillar.imagePosition}`}
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-tvk-red-gradient px-3.5 py-1 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[#FFD600] shadow">
                      {pillar.badge}
                    </span>
                  </div>
                </div>

                {/* Text Half */}
                <div
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <p className="font-display text-xs font-extrabold uppercase tracking-[0.24em] text-[#D71920]">
                    {pillar.eyebrow}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-black text-[#8B0000] sm:text-3xl">
                    {isTamil ? pillar.tamilTitle : pillar.title}
                  </h3>
                  <p className="font-tamil mt-1 text-base font-bold text-[#B8860B]">
                    {isTamil ? pillar.title : pillar.tamilTitle}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#3D1C1C]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pillar.highlights.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm font-semibold text-[#4A1C1C]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFD600] text-[#8B0000]">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4-Column Split Journey Milestones */}
        <div className="mt-24">
          <div className="mb-10 text-center">
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.28em] text-[#D71920]">
              THE PATH FORWARD
            </p>
            <h3 className="font-display mt-2 text-2xl font-black uppercase tracking-wider text-[#8B0000] sm:text-4xl">
              JOURNEY <span className="text-[#D49B00]">MILESTONES</span>
            </h3>
          </div>

          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.75}
            stagger={0.12}
            threshold={0.1}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {JOURNEY_MILESTONES.map((m) => (
              <div
                key={m.step}
                className="overflow-hidden rounded-2xl border-2 border-[#D71920]/20 bg-white shadow-md transition-transform hover:-translate-y-1"
              >
                <div className="relative h-36 w-full overflow-hidden">
                  <img
                    src={m.imageUrl}
                    alt={m.title}
                    loading="lazy"
                    className={`h-full w-full object-cover ${m.imagePosition}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#8B0000]/80 to-transparent" />
                  <span className="absolute bottom-3 left-4 font-display text-xs font-black uppercase tracking-[0.2em] text-[#FFD600]">
                    {m.step} • {m.year}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-display text-lg font-black text-[#8B0000]">
                    {m.title}
                  </h4>
                  <p className="font-tamil mt-1 text-xs font-bold text-[#B8860B]">
                    {m.tamilTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3D1C1C]">
                    {m.summary}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedContent>
        </div>

        {/* Bilingual FAQ Accordion */}
        <div className="mx-auto mt-24 max-w-4xl">
          <div className="mb-10 text-center">
            <p className="font-display text-xs font-extrabold uppercase tracking-[0.28em] text-[#D71920]">
              POSTER GUIDE
            </p>
            <h3 className="font-display mt-2 text-2xl font-black uppercase tracking-wider text-[#8B0000] sm:text-4xl">
              FREQUENTLY ASKED <span className="text-[#D49B00]">QUESTIONS</span>
            </h3>
          </div>

          <div className="space-y-4">
            {POSTER_FAQ.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border-2 border-[#D71920]/20 bg-[#FFFDF8]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <p className="font-display text-base font-extrabold text-[#8B0000]">
                        {item.question}
                      </p>
                      <p className="font-tamil mt-0.5 text-xs font-bold text-[#B8860B]">
                        {item.tamilQuestion}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D71920] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#D71920]/15 bg-white px-6 py-4 text-sm leading-relaxed text-[#3D1C1C]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
