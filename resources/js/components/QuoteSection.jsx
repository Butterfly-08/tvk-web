import { BRAND, QUOTE_CONTENT } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function QuoteSection() {
  const { isTamil } = useLanguage();

  const pillars = isTamil
    ? ['சமத்துவம்', 'ஒற்றுமை', 'முன்னேற்றம்']
    : ['Equality', 'Unity', 'Progress'];

  return (
    <section
      id="quote"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <Reveal variant="scale" className="mx-auto max-w-5xl pr-2.5 pb-2.5 sm:pr-0 sm:pb-0">
          <div className="group relative">
            {/* Crisp Offset Golden Accent Frame Behind Card (Zero Muddy Blur) */}
            <div
              className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border-2 border-[#FACC15] transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5"
              aria-hidden="true"
            />

            {/* Main Pure-White Editorial Highlight Card */}
            <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-lg shadow-neutral-900/5">
              {/* Top TVK Flag Accent Bar */}
              <div className="h-1.5 w-full tvk-flag-bar" aria-hidden="true" />

              {/* Decorative Editorial Opening & Closing Quote Glyphs */}
              <svg
                viewBox="0 0 80 64"
                className="pointer-events-none absolute left-5 top-6 h-12 w-14 text-[#FACC15]/45 sm:left-8 sm:top-8 sm:h-16 sm:w-20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.5 64C7.5 64 0 55.8 0 43.2 0 25.5 13.5 9.8 31.8 0l5.4 8.8C25.4 15.6 18.8 24.4 17.5 34.4c1.4-.4 3-.6 4.6-.6 8.5 0 15.2 6.5 15.2 15C37.3 57.5 29.5 64 18.5 64zm42.7 0c-11 0-18.5-8.2-18.5-20.8C42.7 25.5 56.2 9.8 74.5 0l5.4 8.8C68.1 15.6 61.5 24.4 60.2 34.4c1.4-.4 3-.6 4.6-.6 8.5 0 15.2 6.5 15.2 15C80 57.5 72.2 64 61.2 64z" />
              </svg>

              <svg
                viewBox="0 0 80 64"
                className="pointer-events-none absolute bottom-6 right-5 h-12 w-14 rotate-180 text-[#C8102E]/15 sm:bottom-8 sm:right-8 sm:h-16 sm:w-20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.5 64C7.5 64 0 55.8 0 43.2 0 25.5 13.5 9.8 31.8 0l5.4 8.8C25.4 15.6 18.8 24.4 17.5 34.4c1.4-.4 3-.6 4.6-.6 8.5 0 15.2 6.5 15.2 15C37.3 57.5 29.5 64 18.5 64zm42.7 0c-11 0-18.5-8.2-18.5-20.8C42.7 25.5 56.2 9.8 74.5 0l5.4 8.8C68.1 15.6 61.5 24.4 60.2 34.4c1.4-.4 3-.6 4.6-.6 8.5 0 15.2 6.5 15.2 15C80 57.5 72.2 64 61.2 64z" />
              </svg>

              <div className="relative z-10 px-5 py-9 text-center sm:px-14 sm:py-16">
                {/* Core Principle Pill Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C8102E]/25 bg-white px-3.5 py-1.5 shadow-sm sm:px-4">
                  <span className="h-2 w-2 rounded-full bg-[#C8102E]" aria-hidden="true" />
                  <span className="font-tamil text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C8102E] sm:text-xs sm:tracking-[0.2em]">
                    {isTamil ? QUOTE_CONTENT.labelTa : QUOTE_CONTENT.labelEn}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#FACC15]" aria-hidden="true" />
                </div>

                {/* Highlighted Bilingual Statement */}
                <blockquote className="font-tamil mx-auto mt-6 max-w-4xl text-xl font-black leading-[1.55] tracking-tight text-neutral-900 sm:mt-7 sm:text-4xl sm:leading-[1.4]">
                  {isTamil ? (
                    <>
                      “
                      <span className="inline rounded-md bg-[#FACC15] px-2 py-0.5 text-neutral-900 box-decoration-clone sm:px-3">
                        பிறப்பொக்கும் எல்லா உயிர்க்கும்
                      </span>{' '}
                      — ஒற்றுமையும் உழைப்பும் இணையும் போது,{' '}
                      <span className="text-[#C8102E] underline decoration-[#FACC15] decoration-4 underline-offset-4">
                        தமிழ்நாட்டில் புதிய விடியல் பிறக்கும்
                      </span>
                      .”
                    </>
                  ) : (
                    <>
                      “
                      <span className="inline rounded-md bg-[#FACC15] px-2 py-0.5 text-neutral-900 box-decoration-clone sm:px-3">
                        All lives are equal by birth
                      </span>{' '}
                      — when unity and honest effort come together,{' '}
                      <span className="text-[#C8102E] underline decoration-[#FACC15] decoration-4 underline-offset-4">
                        a new dawn rises for Tamil Nadu
                      </span>
                      .”
                    </>
                  )}
                </blockquote>

                {/* Attribution Divider with TVK Logo & Values */}
                <div className="mt-9 flex flex-col items-center gap-4">
                  <div className="flex w-full max-w-md items-center gap-4">
                    <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 shadow-sm">
                      <img
                        src={BRAND.logoUrl}
                        alt="TVK Logo"
                        className="h-7 w-7 rounded-full object-contain"
                      />
                      <span className="font-tamil text-sm font-extrabold text-neutral-900">
                        {isTamil ? QUOTE_CONTENT.attributionTa : QUOTE_CONTENT.attributionEn}
                      </span>
                    </div>
                    <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-tamil text-xs font-bold uppercase tracking-widest text-neutral-500">
                    {pillars.map((word, idx) => (
                      <span key={word} className="inline-flex items-center gap-4">
                        <span>{word}</span>
                        {idx < pillars.length - 1 && (
                          <span className="text-[#C8102E]" aria-hidden="true">
                            •
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
