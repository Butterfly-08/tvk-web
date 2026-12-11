import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

/* Lightweight GPU-animated rising TVK stars & petal sparks behind the leader cutout */
const HERO_SPARKS = [
  { x: '16%', bottom: '28%', size: 14, color: '#C8102E', dur: '4.4s', delay: '0s', shape: 'star' },
  { x: '26%', bottom: '46%', size: 11, color: '#EAB308', dur: '5.2s', delay: '0.8s', shape: 'diamond' },
  { x: '36%', bottom: '22%', size: 10, color: '#C8102E', dur: '4.8s', delay: '1.6s', shape: 'star' },
  { x: '68%', bottom: '26%', size: 13, color: '#EAB308', dur: '4.6s', delay: '0.4s', shape: 'star' },
  { x: '78%', bottom: '42%', size: 10, color: '#C8102E', dur: '5.4s', delay: '1.2s', shape: 'diamond' },
  { x: '84%', bottom: '24%', size: 12, color: '#EAB308', dur: '4.9s', delay: '2.1s', shape: 'star' },
  { x: '22%', bottom: '62%', size: 9, color: '#C8102E', dur: '5.0s', delay: '2.6s', shape: 'star' },
  { x: '74%', bottom: '58%', size: 11, color: '#C8102E', dur: '4.5s', delay: '1.8s', shape: 'star' },
  { x: '56%', bottom: '66%', size: 9, color: '#EAB308', dur: '5.6s', delay: '0.6s', shape: 'diamond' },
  { x: '44%', bottom: '52%', size: 10, color: '#EAB308', dur: '4.7s', delay: '3.0s', shape: 'star' },
];

export default function Hero({ onNavigate }) {
  const { isTamil } = useLanguage();
  const [districtCount, setDistrictCount] = useState(38);

  /* Smooth lightweight count-up animation for the 38 districts stat */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDistrictCount(Math.max(1, Math.round(eased * 38)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tickerItems = isTamil
    ? [
        BRAND.tamilName,
        BRAND.mottoTamil,
        'மக்களுக்காக... மக்களுடன்...',
        'சமூக நீதி • கல்வி • மக்கள் நலன்',
      ]
    : [
        BRAND.fullName,
        BRAND.mottoEnglish,
        'For the People, With the People',
        'Social Justice • Education • Public Welfare',
      ];

  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-20 sm:pt-24">
      {/* Main Hero Area with Refined Lighter Full-Width Waving TVK Flag */}
      <div className="relative bg-white">
        {/* Sleeker, Softer-Density Waving TVK Flag (Red - Yellow - Red) Across Full Width */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[125px] overflow-hidden opacity-[0.76] sm:h-[185px] lg:h-[215px]"
          aria-hidden="true"
        >
          {/* Primary Seamless Waving Red - Yellow - Red Flag Ribbon */}
          <svg
            viewBox="0 0 2880 340"
            preserveAspectRatio="none"
            className="tvk-flag-wave absolute bottom-0 left-0 h-full w-[200%]"
          >
            {/* Top Crimson Red Band (Slimmer, Refined Proportions) */}
            <path
              fill="#C8102E"
              d="M0,96 C240,52 480,140 720,96 C960,52 1200,140 1440,96 C1680,52 1920,140 2160,96 C2400,52 2640,140 2880,96 L2880,174 C2640,218 2400,130 2160,174 C1920,218 1680,130 1440,174 C1200,218 960,130 720,174 C480,218 240,130 0,174 Z"
            />
            {/* Middle Golden Yellow Band */}
            <path
              fill="#FACC15"
              d="M0,172 C240,128 480,216 720,172 C960,128 1200,216 1440,172 C1680,128 1920,216 2160,172 C2400,128 2640,216 2880,172 L2880,260 C2640,304 2400,216 2160,260 C1920,304 1680,216 1440,260 C1200,304 960,216 720,260 C480,304 240,216 0,260 Z"
            />
            {/* Bottom Crimson Red Band */}
            <path
              fill="#C8102E"
              d="M0,258 C240,214 480,302 720,258 C960,214 1200,302 1440,258 C1680,214 1920,302 2160,258 C2400,214 2640,302 2880,258 L2880,340 L0,340 Z"
            />
          </svg>

          {/* Subtle Secondary Cloth-Ripple Layer */}
          <svg
            viewBox="0 0 2880 340"
            preserveAspectRatio="none"
            className="tvk-flag-wave-slow absolute bottom-0 left-0 h-full w-[200%] opacity-15"
          >
            <path
              fill="#990D23"
              d="M0,126 C360,84 1080,168 1440,126 C1800,84 2520,168 2880,126 L2880,156 C2520,198 1800,114 1440,156 C1080,198 360,114 0,156 Z"
            />
            <path
              fill="#CA8A04"
              d="M0,210 C360,168 1080,252 1440,210 C1800,168 2520,252 2880,210 L2880,240 C2520,282 1800,198 1440,240 C1080,282 360,198 0,240 Z"
            />
          </svg>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 items-end gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Editorial Column */}
            <div className="pt-6 pb-2 sm:pt-12 sm:pb-6 lg:col-span-6 lg:pt-14 lg:pb-14 xl:col-span-7">
              <div className="tvk-hero-in inline-flex max-w-full items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 shadow-sm sm:rounded-full sm:gap-2.5 sm:px-3.5">
                <img
                  src={BRAND.logoUrl}
                  alt="TVK Emblem"
                  className="h-5 w-5 shrink-0 rounded-full object-contain"
                />
                <span className="font-tamil text-[11px] font-bold leading-snug text-[#C8102E] sm:text-xs">
                  {isTamil
                    ? `${BRAND.tamilName} • ${BRAND.mottoTamil}`
                    : `${BRAND.fullName} — ${BRAND.mottoEnglish}`}
                </span>
              </div>

              <h1 className="tvk-hero-in tvk-delay-1 font-tamil mt-4 text-3xl font-black leading-[1.1] tracking-tight text-neutral-900 sm:mt-5 sm:text-5xl lg:text-6xl xl:text-7xl">
                <span className="block">
                  {isTamil ? BRAND.heroHeadlineTamil1 : BRAND.heroHeadlineEn1}
                </span>
                <span className="mt-1 block text-[#C8102E]">
                  {isTamil ? BRAND.heroHeadlineTamil2 : BRAND.heroHeadlineEn2}
                </span>
              </h1>

              <div
                className="tvk-hero-in tvk-delay-2 mt-4 h-1 w-20 tvk-flag-bar rounded-full sm:mt-5 sm:w-24"
                aria-hidden="true"
              />

              <p className="tvk-hero-in tvk-delay-2 font-tamil mt-4 max-w-2xl text-sm leading-relaxed text-neutral-700 sm:mt-5 sm:text-lg">
                {isTamil ? BRAND.heroLeadTamil : BRAND.heroLeadEn}
              </p>

              <div className="tvk-hero-in tvk-delay-3 mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('#introduction')}
                  className="tvk-btn-sheen group inline-flex items-center justify-center gap-2 rounded-md bg-[#C8102E] px-4 py-3 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#990D23] hover:shadow-md sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <span>{isTamil ? 'கழகம் பற்றி அறிக' : 'Read Our Vision'}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate ? onNavigate('gallery') : scrollToSection('#gallery')
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-3 text-xs font-bold text-neutral-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8102E] hover:text-[#C8102E] sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <span>{isTamil ? 'புகைப்படத் தொகுப்பு' : 'Photo Gallery'}</span>
                </button>
              </div>

              {/* Clean Pure-White Stats Strip Resting Sharply Above the Waving Flag */}
              <div className="tvk-hero-in tvk-delay-4 mt-7 grid max-w-xl grid-cols-3 gap-2.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-3.5 shadow-md sm:mt-10 sm:gap-6 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <p className="font-display text-sm font-extrabold text-neutral-900 sm:text-2xl">
                    {isTamil ? 'பிப் 2024' : 'Feb 2024'}
                  </p>
                  <p className="font-tamil mt-0.5 text-[10px] leading-snug text-neutral-500 sm:text-xs">
                    {isTamil ? 'தொடக்கம்' : 'Founded'}
                  </p>
                </div>
                <div className="min-w-0 border-l border-neutral-200 pl-2.5 sm:pl-6">
                  <p className="font-display text-sm font-extrabold text-neutral-900 sm:text-2xl">
                    {districtCount}
                  </p>
                  <p className="font-tamil mt-0.5 text-[10px] leading-snug text-neutral-500 sm:text-xs">
                    {isTamil ? 'மாவட்டங்கள்' : 'Districts Active'}
                  </p>
                </div>
                <div className="min-w-0 border-l border-neutral-200 pl-2.5 sm:pl-6">
                  <p className="font-tamil text-sm font-extrabold text-[#C8102E] sm:text-xl">
                    {isTamil ? 'சமத்துவம்' : 'Equality'}
                  </p>
                  <p className="font-tamil mt-0.5 text-[10px] leading-snug text-neutral-500 sm:text-xs">
                    {isTamil ? 'அடிப்படை அறம்' : 'Core Principle'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column — Cutout Portrait with Animated Kinetic Sunrise Rays & Rising TVK Star Sparks Behind Him */}
            <div className="tvk-hero-in tvk-delay-2 relative flex items-end justify-center lg:col-span-6 lg:justify-end xl:col-span-5">
              <div className="relative flex w-full max-w-[300px] items-end justify-center sm:max-w-[400px] lg:max-w-[500px]">
                {/* Crisp Animated Vector Sunrise Rays Behind Vijay's Shoulders & Raised Fist (Zero Circle, Zero Blur, Pure White Backdrop) */}
                <svg
                  viewBox="0 0 480 480"
                  className="pointer-events-none absolute bottom-12 left-1/2 z-0 w-full -translate-x-1/2"
                  aria-hidden="true"
                >
                  <g className="tvk-ray-breathe">
                    <line x1="240" y1="260" x2="240" y2="34" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                    <line x1="240" y1="260" x2="148" y2="54" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
                    <line x1="240" y1="260" x2="332" y2="54" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
                    <line x1="240" y1="260" x2="72" y2="112" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
                    <line x1="240" y1="260" x2="408" y2="112" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
                    <line x1="240" y1="260" x2="36" y2="196" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
                    <line x1="240" y1="260" x2="444" y2="196" stroke="#C8102E" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
                    <line x1="240" y1="260" x2="192" y2="40" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
                    <line x1="240" y1="260" x2="288" y2="40" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
                    <line x1="240" y1="260" x2="108" y2="78" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                    <line x1="240" y1="260" x2="372" y2="78" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                  </g>
                </svg>

                {/* Rising Crimson & Golden TVK Stars and Sparks Floating Up Behind Vijay */}
                <div
                  className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
                  aria-hidden="true"
                >
                  {HERO_SPARKS.map((spark, idx) => (
                    <span
                      key={idx}
                      className="tvk-spark-rise absolute"
                      style={{
                        left: spark.x,
                        bottom: spark.bottom,
                        '--spark-dur': spark.dur,
                        '--spark-delay': spark.delay,
                      }}
                    >
                      {spark.shape === 'star' ? (
                        <svg
                          width={spark.size}
                          height={spark.size}
                          viewBox="0 0 24 24"
                          fill={spark.color}
                        >
                          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                        </svg>
                      ) : (
                        <svg
                          width={spark.size}
                          height={spark.size}
                          viewBox="0 0 16 16"
                          fill={spark.color}
                        >
                          <rect x="8" y="1" width="8" height="8" rx="1.5" transform="rotate(45 8 1)" />
                        </svg>
                      )}
                    </span>
                  ))}
                </div>

                {/* Background-Removed Transparent PNG Cutout Anchored Cleanly Above the Waving Flag */}
                <img
                  src={BRAND.heroCutoutUrl}
                  alt={isTamil ? BRAND.tamilName : BRAND.fullName}
                  className="relative z-10 block h-auto w-[92%] max-w-[450px] select-none drop-shadow-[0_14px_24px_rgba(17,24,39,0.18)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Full-Width Crimson Ticker Strip Directly Below the Waving Flag */}
      <div className="tvk-marquee-wrap relative z-20 border-t-2 border-[#FACC15] bg-[#C8102E] py-3.5 text-white">
        <div className="tvk-marquee-track items-center gap-8 font-tamil text-xs font-bold tracking-wide sm:text-sm">
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map(
            (text, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{text}</span>
                <span className="text-[#FACC15]" aria-hidden="true">
                  ★
                </span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
