import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import {
  HERITAGE_PILLARS,
  JOURNEY_MILESTONES,
  POSTER_FAQ,
} from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function HeritageSplit() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showAllFaq, setShowAllFaq] = useState(false);
  const { isTamil } = useLanguage();
  const visibleFaqs = showAllFaq ? POSTER_FAQ : POSTER_FAQ.slice(0, 6);

  return (
    <section
      id="heritage-split"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Pillars Heading */}
        <Reveal variant="up" className="max-w-2xl">
          <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
            {isTamil ? 'செயல் திட்டம்' : 'Policy Focus'}
          </p>
          <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            {isTamil
              ? 'மக்கள் நலனும் கொள்கை வழிநடத்தலும்'
              : 'Our Priorities & Ideological Roots'}
          </h2>
        </Reveal>

        {/* Alternating Editorial Showcase — Every Poster 100% Full Uncropped */}
        <div className="mt-10 space-y-12">
          {HERITAGE_PILLARS.map((pillar, index) => {
            const isReversed = index % 2 === 1;
            const highlights = isTamil ? pillar.highlightsTa : pillar.highlightsEn;
            const accentBorder = index % 2 === 0 ? 'border-[#C8102E]' : 'border-[#FACC15]';

            return (
              <Reveal key={pillar.id} variant={isReversed ? 'right' : 'left'}>
                <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-9 lg:grid-cols-12">
                  <div className={`pr-2.5 pb-2.5 sm:pr-0 sm:pb-0 lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="group relative mx-auto max-w-xs sm:max-w-sm">
                      <div
                        className={`pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-2xl border-2 transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5 ${accentBorder}`}
                        aria-hidden="true"
                      />
                      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm">
                        <img
                          src={pillar.imageUrl}
                          alt={isTamil ? pillar.titleTa : pillar.titleEn}
                          loading="lazy"
                          className="block h-auto w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                      {isTamil ? pillar.eyebrowTa : pillar.eyebrowEn}
                    </p>
                    <h3 className="font-tamil mt-2 text-xl font-extrabold text-neutral-900 sm:text-3xl">
                      {isTamil ? pillar.titleTa : pillar.titleEn}
                    </h3>
                    <p className="font-tamil mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                      {isTamil ? pillar.descriptionTa : pillar.descriptionEn}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-neutral-200 pt-5">
                      {highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 font-tamil text-sm text-neutral-800"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E] stroke-[2.5]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Movement Timeline — Full Uncropped Print Cards with Staggered Reveal */}
        <div className="mt-16 border-t border-neutral-200 pt-14">
          <Reveal variant="up" className="max-w-2xl">
            <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              {isTamil ? 'கழகப் பயணம்' : 'Milestones'}
            </p>
            <h3 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
              {isTamil ? 'இதுவரை கடந்த பாதை' : 'Key Moments in the Movement'}
            </h3>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <Reveal key={item.yearEn} variant="up" delay={idx * 90} className="flex">
                <div className="group flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8102E] hover:shadow-lg">
                  <div className="bg-white p-3 pb-0">
                    <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                      <img
                        src={item.imageUrl}
                        alt={isTamil ? item.titleTa : item.titleEn}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="inline-block w-fit rounded bg-[#FACC15] px-2 py-0.5 font-tamil text-[11px] font-bold text-neutral-900">
                      {isTamil ? item.yearTa : item.yearEn}
                    </span>
                    <h4 className="font-tamil mt-2.5 text-base font-bold text-neutral-900">
                      {isTamil ? item.titleTa : item.titleEn}
                    </h4>
                    <p className="font-tamil mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {isTamil ? item.summaryTa : item.summaryEn}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Real TVK FAQ */}
        <div className="mt-16 border-t border-neutral-200 pt-14">
          <Reveal variant="up" className="mx-auto max-w-3xl">
            <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              {isTamil ? 'கேள்வி - பதில்' : 'Questions & Answers'}
            </p>
            <h3 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
              {isTamil ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'About TVK — Frequently Asked Questions'}
            </h3>

            <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
              {visibleFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="font-tamil text-sm font-bold text-neutral-900 sm:text-base">
                        {isTamil ? faq.questionTa : faq.questionEn}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#C8102E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="tvk-modal-in pb-4 pr-8 font-tamil text-sm leading-relaxed text-neutral-600">
                        {isTamil ? faq.answerTa : faq.answerEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {POSTER_FAQ.length > 6 && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllFaq((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 font-tamil text-xs font-bold text-neutral-900 transition-colors hover:border-[#C8102E] hover:text-[#C8102E]"
                >
                  {showAllFaq
                    ? isTamil
                      ? 'குறைவான கேள்விகளைக் காட்டு'
                      : 'Show Fewer Questions'
                    : isTamil
                      ? `அனைத்து ${POSTER_FAQ.length} கேள்விகளையும் காண்க`
                      : `View All ${POSTER_FAQ.length} Questions`}
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
