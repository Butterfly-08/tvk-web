import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flag } from 'lucide-react';
import { BRAND } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import MaskedHeading from './MaskedHeading';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sections 3 & 4: Main Visual Showcase (TVK Flag)
 * Pure White background with Crimson Red & Royal Gold borders.
 */
export default function FlagShowcase() {
  const sectionRef = useRef(null);
  const flagFrameRef = useRef(null);
  const { isTamil } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(flagFrameRef.current, {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="flag-showcase"
      ref={sectionRef}
      className="relative overflow-hidden border-y-2 border-[#FFD600] bg-white py-24 sm:py-32"
    >
      {/* Subtle Tamil Nadu Architectural Watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 opacity-[0.07]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 320"
          className="h-auto w-full text-[#D71920]"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,320 L0,260 L90,260 L90,220 L115,175 L140,220 L140,260 L280,260 L280,210 L300,150 L320,120 L340,150 L360,210 L360,260 L540,260 L540,235 L680,235 L695,180 L710,125 L720,90 L730,125 L745,180 L760,235 L920,235 L920,260 L1080,260 L1080,205 L1100,155 L1120,205 L1120,260 L1290,260 L1290,220 L1320,185 L1350,220 L1350,260 L1440,260 L1440,320 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#D71920]/40 bg-white px-4 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#D71920]">
            <Flag className="h-3.5 w-3.5" />
            <span>{isTamil ? 'முதன்மைக் காட்சி' : 'MAIN VISUAL SHOWCASE'}</span>
          </span>
          <div className="mt-4">
            <MaskedHeading
              text={isTamil ? 'தமிழக வெற்றிக் கழகம்' : 'TAMILAGA VETTRI KAZHAGAM'}
              tag="h2"
              src={BRAND.officialFlagUrl}
              fillScale={1.25}
              parallax={26}
              brightness={1.15}
              saturation={1.3}
              reveal="scale"
              trigger="view"
              outline
              outlineColor="#D71920"
              outlineWidth={1.4}
              weight={900}
              textScale={0.055}
              className="font-display uppercase"
            />
          </div>
          <p className="font-tamil mx-auto mt-3 max-w-2xl text-base font-medium text-[#4A1C1C] sm:text-lg">
            தமிழ்நாட்டின் பண்பாட்டையும் மக்கள் ஒற்றுமையையும் பிரதிபலிக்கும் வண்ணக் காட்சி
          </p>
        </div>

        {/* White Card with Red & Gold Double Border */}
        <div ref={flagFrameRef} className="mx-auto max-w-4xl">
          <div className="relative rounded-3xl border-4 border-[#D71920] bg-white p-2 shadow-[0_24px_60px_rgba(215,25,32,0.12)] sm:p-3">
            <div className="rounded-2xl border-2 border-[#FFD600] bg-white p-2 sm:p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                <img
                  src={BRAND.officialFlagUrl}
                  alt="Tamilaga Vettri Kazhagam Flag Showcase"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="animate-flag-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4 flex flex-col items-center justify-between gap-2 px-2 text-center sm:flex-row sm:text-left">
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-[#8B0000]">
                  {isTamil
                    ? 'தமிழக வெற்றிக் கழகம் — கொடி மற்றும் மக்கள் இயக்கம்'
                    : 'TAMILAGA VETTRI KAZHAGAM — FLAG & MOVEMENT'}
                </p>
                <span className="font-display text-[11px] font-black uppercase tracking-[0.2em] text-[#B8860B]">
                  #FFFFFF • #D71920 • #FFD600
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
