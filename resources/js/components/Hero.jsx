import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Sparkles, Award } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import StarBorder from './StarBorder';
import { BRAND } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'தமிழக வெற்றிக் கழகம்',
  '•',
  'மக்களுக்காக... மக்களுடன்...',
  '•',
  'TAMILAGA VETTRI KAZHAGAM',
  '•',
  'பிறப்பொக்கும் எல்லா உயிர்க்கும்',
  '•',
  'ஒரு புதிய பயணத்தின் தொடக்கம்',
  '•',
];

/**
 * Section 1: Main Cinematic Hero Poster (White, Red & Gold Theme, Bilingual EN / TA)
 */
export default function Hero() {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { isTamil } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
      });

      if (portraitRef.current) {
        gsap.from(portraitRef.current, {
          scale: 0.94,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.out',
          delay: 0.2,
        });

        gsap.to(portraitRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    if (window.innerWidth < 1024) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 4, ry: nx * 5 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const scrollToNext = () => {
    const next = document.querySelector('#introduction');
    if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#FFFFFF] pt-24 pb-20"
    >
      {/* Layer 1: Pure White Base */}
      <div
        className="absolute inset-0 z-0 bg-white"
        aria-hidden="true"
      />

      {BRAND.heroBgImageUrl && (
        <div
          className="pointer-events-none absolute inset-0 z-[1] opacity-[0.08] mix-blend-multiply"
          style={{
            backgroundImage: `url(${BRAND.heroBgImageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
          aria-hidden="true"
        />
      )}

      <div
        className="animate-ray-pulse pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'conic-gradient(from 200deg at 72% 45%, transparent 0deg, rgba(255, 214, 0, 0.22) 22deg, transparent 50deg, rgba(215, 25, 32, 0.14) 82deg, transparent 120deg)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(circle at 74% 45%, rgba(255, 214, 0, 0.34) 0%, rgba(215, 25, 32, 0.16) 40%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <ParticleCanvas className="absolute inset-0 z-[3] opacity-80" density={65} />

      <div
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8"
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.25s ease-out',
        }}
      >
        <div className="lg:col-span-7 text-left">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-[#D49B00]/60 bg-white/95 px-4 py-1.5 shadow-[0_4px_16px_rgba(255,214,0,0.22)] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#D71920]" />
            <span className="font-tamil text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#8B0000]">
              {isTamil ? BRAND.tamilName : `${BRAND.tamilName} • ${BRAND.shortName}`}
            </span>
          </div>

          <h1 className="hero-stagger font-tamil text-4xl font-black leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-[#8B0000] drop-shadow-[0_4px_12px_rgba(139,0,0,0.12)]">
              {isTamil ? BRAND.heroHeadlineLine1 : 'FOR THE PEOPLE...'}
            </span>
            <span className="mt-2 block text-[#D71920] drop-shadow-[0_4px_16px_rgba(215,25,32,0.18)]">
              {isTamil ? BRAND.heroHeadlineLine2 : 'WITH THE PEOPLE...'}
            </span>
          </h1>

          <div className="hero-stagger mt-6 flex items-center gap-4">
            <span
              className="h-1.5 w-16 rounded-full bg-gradient-to-r from-[#D71920] via-[#FFD600] to-[#8B0000]"
              aria-hidden="true"
            />
            <p className="font-display text-sm font-black uppercase tracking-[0.24em] text-[#1A0808] sm:text-base">
              {isTamil ? BRAND.tamilName : BRAND.fullName}
            </p>
          </div>

          <p className="hero-stagger font-tamil mt-4 max-w-xl text-lg font-semibold leading-relaxed text-[#4A1C1C] sm:text-xl">
            {isTamil
              ? BRAND.heroTagline
              : 'The Beginning of a New Journey — மக்களுக்காக... மக்களுடன்...'}
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-5">
            <motion.button
              type="button"
              onClick={scrollToNext}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-tvk-red-gradient px-8 py-4 font-display text-xs font-black uppercase tracking-[0.2em] text-[#FFD600] shadow-[0_10px_30px_rgba(215,25,32,0.38)] transition-shadow hover:shadow-[0_14px_40px_rgba(215,25,32,0.55)]"
            >
              <span>{isTamil ? 'மேலும் அறிக' : BRAND.heroCta}</span>
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
            </motion.button>

            <StarBorder
              as="a"
              href="#flag-showcase"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#flag-showcase')?.scrollIntoView({ behavior: 'smooth' });
              }}
              theme="light"
              color="#D71920"
              trailColor="#FFD600"
              backgroundColor="#FFD600"
              textColor="#8B0000"
              borderColor="rgba(215, 25, 32, 0.5)"
              thickness={2}
              radius={999}
              stars={2}
              sparkle
              className="!px-7 !py-3.5 font-display text-xs font-black uppercase tracking-[0.16em] shadow-[0_6px_20px_rgba(255,214,0,0.4)]"
            >
              {isTamil ? 'கொடி காட்சி' : 'Flag Showcase'}
            </StarBorder>
          </div>
        </div>

        <div ref={portraitRef} className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[390px] sm:max-w-[430px]">
            <div
              className="absolute -inset-5 rounded-3xl bg-gradient-to-tr from-[#D71920]/40 via-[#FFD600]/45 to-[#8B0000]/30 opacity-90 blur-2xl"
              aria-hidden="true"
            />

            <div className="absolute -right-3 -top-3 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white bg-tvk-yellow-gradient text-[#8B0000] shadow-[0_8px_24px_rgba(215,25,32,0.3)]">
              <Award className="h-7 w-7" />
            </div>

            <div className="relative overflow-hidden rounded-3xl border-2 border-[#FFD600] bg-white p-2.5 shadow-[0_28px_70px_rgba(139,0,0,0.25)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#FFFDF8]">
                <img
                  src={BRAND.leaderImageUrl}
                  alt="Tamilaga Vettri Kazhagam Leader Portrait"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#8B0000]/85 via-[#8B0000]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full border border-[#FFD600] bg-white/95 px-3.5 py-1 font-display text-[10px] font-black uppercase tracking-[0.18em] text-[#8B0000] shadow">
                    {isTamil ? 'அதிகாரப்பூர்வ போஸ்டர்' : 'TVK OFFICIAL POSTER'}
                  </span>
                  <span className="h-3 w-3 rounded-full bg-[#FFD600] shadow-[0_0_12px_#FFD600]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 overflow-hidden border-t-2 border-[#FFD600] bg-tvk-red-gradient py-2.5 text-white shadow-[0_-6px_24px_rgba(139,0,0,0.2)]">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span
              key={idx}
              className={`font-tamil text-xs font-extrabold tracking-[0.2em] sm:text-sm ${
                text === '•' ? 'text-[#FFD600]' : 'text-white'
              }`}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
