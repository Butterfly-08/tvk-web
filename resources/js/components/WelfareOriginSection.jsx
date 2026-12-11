import { WELFARE_ORIGIN } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function WelfareOriginSection() {
  const { isTamil } = useLanguage();
  const evolution = isTamil ? WELFARE_ORIGIN.evolutionTa : WELFARE_ORIGIN.evolutionEn;

  return (
    <section
      id="welfare-origin"
      className="border-t border-neutral-200 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Classic 1992 Welfare Association Photo (100% Full Uncropped) */}
          <Reveal variant="left" className="lg:col-span-5">
            <div className="group relative mx-auto max-w-md lg:max-w-lg">
              <div
                className="pointer-events-none absolute -left-2.5 -top-2.5 h-16 w-16 rounded-tl-2xl border-l-4 border-t-4 border-[#C8102E] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-16 w-16 rounded-br-2xl border-b-4 border-r-4 border-[#FACC15] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg shadow-neutral-900/10">
                <img
                  src={WELFARE_ORIGIN.imageUrl}
                  alt={isTamil ? WELFARE_ORIGIN.headingTa : WELFARE_ORIGIN.headingEn}
                  loading="lazy"
                  className="block h-auto w-full rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Bold Crimson Heading, Origin Story & Iconic Golden 1992 Display */}
          <Reveal variant="right" delay={100} className="lg:col-span-7">
            <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              {isTamil ? WELFARE_ORIGIN.eyebrowTa : WELFARE_ORIGIN.eyebrowEn}
            </p>

            <h2 className="font-display mt-2 text-3xl font-black leading-[1.12] tracking-tight text-[#990D23] sm:text-4xl lg:text-5xl">
              {isTamil ? WELFARE_ORIGIN.headingTa : WELFARE_ORIGIN.headingEn}
            </h2>

            <p className="font-tamil mt-5 max-w-2xl text-base leading-relaxed text-neutral-700 sm:text-lg">
              {isTamil ? WELFARE_ORIGIN.storyTa : WELFARE_ORIGIN.storyEn}
            </p>

            <p className="font-tamil mt-4 inline-block rounded-md border-l-4 border-[#C8102E] bg-neutral-50 px-4 py-2 text-sm font-extrabold text-neutral-900 sm:text-base">
              {isTamil ? WELFARE_ORIGIN.mottoTa : WELFARE_ORIGIN.mottoEn}
            </p>

            {/* Iconic Bold Golden 1992 Display + Movement Evolution Strip */}
            <div className="mt-8 flex flex-col gap-6 border-t border-neutral-200 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div
                className="font-display select-none text-7xl font-black leading-none tracking-tight text-[#FACC15] sm:text-8xl lg:text-[7.25rem]"
                style={{ WebkitTextStroke: '1px rgba(202, 138, 4, 0.25)' }}
              >
                {WELFARE_ORIGIN.year}
              </div>

              <div className="flex flex-wrap items-center gap-3 pb-1">
                {evolution.map((step, idx) => (
                  <div key={step.year} className="flex items-center gap-3">
                    <div className="rounded-lg border border-neutral-200 bg-white px-3 py-2">
                      <span className="block font-display text-xs font-black text-[#C8102E]">
                        {step.year}
                      </span>
                      <span className="font-tamil text-xs font-semibold text-neutral-800">
                        {step.label}
                      </span>
                    </div>
                    {idx < evolution.length - 1 && (
                      <span className="font-bold text-neutral-400" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
