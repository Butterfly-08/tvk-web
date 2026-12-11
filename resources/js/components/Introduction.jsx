import { Check } from 'lucide-react';
import { BRAND, INTRODUCTION_CONTENT } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function Introduction() {
  const { isTamil } = useLanguage();
  const highlights = isTamil
    ? INTRODUCTION_CONTENT.highlightsTa
    : INTRODUCTION_CONTENT.highlightsEn;

  return (
    <section
      id="introduction"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10 xl:px-12">
        {/* Staggered Two-Poster Editorial Diptych — 100% Full Uncropped + Smooth Glide */}
        <div className="grid grid-cols-2 items-start gap-3 sm:gap-5 lg:col-span-6">
          <Reveal variant="left">
            <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-md shadow-neutral-900/5 transition-transform duration-300 hover:-translate-y-1.5">
              <div className="mb-2 h-1 w-12 rounded-full bg-[#C8102E]" aria-hidden="true" />
              <img
                src={BRAND.introSplitLeftUrl}
                alt="TVK Public Movement"
                loading="lazy"
                className="block h-auto w-full rounded-xl"
              />
            </figure>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-md shadow-neutral-900/5 transition-transform duration-300 hover:-translate-y-1.5 sm:mt-10">
              <div className="mb-2 h-1 w-12 rounded-full bg-[#FACC15]" aria-hidden="true" />
              <img
                src={BRAND.introSplitRightUrl}
                alt="TVK Ideological Guides"
                loading="lazy"
                className="block h-auto w-full rounded-xl"
              />
            </figure>
          </Reveal>
        </div>

        {/* Clean Human Editorial Text */}
        <Reveal variant="up" delay={80} className="lg:col-span-6">
          <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
            {isTamil ? INTRODUCTION_CONTENT.eyebrowTa : INTRODUCTION_CONTENT.eyebrowEn}
          </p>

          <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            {isTamil ? INTRODUCTION_CONTENT.headingTa : INTRODUCTION_CONTENT.headingEn}
          </h2>

          <p className="font-tamil mt-4 text-base leading-relaxed text-neutral-700">
            {isTamil ? INTRODUCTION_CONTENT.descriptionTa : INTRODUCTION_CONTENT.descriptionEn}
          </p>

          <p className="font-tamil mt-4 text-base leading-relaxed text-neutral-600">
            {isTamil ? INTRODUCTION_CONTENT.secondaryTa : INTRODUCTION_CONTENT.secondaryEn}
          </p>

          <ul className="mt-6 space-y-3 border-t border-neutral-200 pt-6">
            {highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 font-tamil text-sm font-medium text-neutral-800"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8102E] text-white">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
