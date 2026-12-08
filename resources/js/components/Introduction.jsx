import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { BRAND, INTRODUCTION_CONTENT } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const TAMIL_HIGHLIGHTS = [
  'மக்கள் நலனும் சமூகக் கண்ணியமும் கொண்ட சேவை',
  'அனைவருக்கும் சமமான தரமான கல்வி மற்றும் இளைஞர் வாய்ப்பு',
  'தமிழ்நாடு முழுவதும் நகர்ப்புற மற்றும் கிராமப்புற சமச்சீர் வளர்ச்சி',
];

/**
 * Section 2: TVK Brand Introduction (Split-Image Editorial Layout, EN / TA)
 */
export default function Introduction() {
  const sectionRef = useRef(null);
  const { isTamil } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.intro-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highlights = isTamil ? TAMIL_HIGHLIGHTS : INTRODUCTION_CONTENT.highlights;

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 15% 30%, rgba(255, 214, 0, 0.14) 0%, transparent 45%), radial-gradient(circle at 85% 75%, rgba(215, 25, 32, 0.08) 0%, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="intro-reveal grid grid-cols-2 gap-4 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border-2 border-[#D71920]/30 bg-[#FFFDF8] p-1.5 shadow-lg">
            <img
              src={BRAND.introSplitLeftUrl}
              alt="TVK Movement Visual"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-xl object-cover object-top"
            />
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border-2 border-[#FFD600] bg-[#FFFDF8] p-1.5 shadow-lg">
            <img
              src={BRAND.introSplitRightUrl}
              alt="TVK Guiding Ideals Visual"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-xl object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-7 text-left">
          <p className="intro-reveal font-display text-xs font-extrabold uppercase tracking-[0.28em] text-[#D71920]">
            {isTamil ? 'அமைப்பு அறிமுகம்' : INTRODUCTION_CONTENT.eyebrow}
          </p>

          <h2 className="intro-reveal font-display mt-3 text-3xl font-black uppercase tracking-[0.06em] text-[#8B0000] sm:text-5xl">
            {isTamil ? BRAND.tamilName : INTRODUCTION_CONTENT.heading}
          </h2>

          <p className="intro-reveal font-tamil mt-2 text-xl font-bold text-[#B8860B] sm:text-2xl">
            {isTamil ? INTRODUCTION_CONTENT.heading : INTRODUCTION_CONTENT.tamilSubheading}
          </p>

          <div className="intro-reveal my-6 flex items-center gap-3">
            <span className="h-1 w-16 rounded-full bg-[#D71920]" />
            <span className="h-2.5 w-2.5 rotate-45 border border-[#D71920] bg-[#FFD600]" />
            <span className="h-1 w-10 rounded-full bg-[#FFD600]" />
          </div>

          <p className="intro-reveal font-tamil text-lg font-medium leading-relaxed text-[#2D1010]">
            {isTamil
              ? 'தமிழக வெற்றிக் கழகம் (TVK) மக்கள் நலன், சமூகப் பொறுப்பு, அனைவரையும் உள்ளடக்கிய வளர்ச்சி மற்றும் வெளிப்படையான மக்கள் சேவை ஆகியவற்றை மையமாகக் கொண்டு தமிழ்நாட்டில் உருவாக்கப்பட்ட அரசியல் இயக்கமாகும்.'
              : INTRODUCTION_CONTENT.description}
          </p>

          <p className="intro-reveal font-tamil mt-4 text-sm leading-relaxed text-[#6B3A3A] sm:text-base">
            {isTamil
              ? 'தமிழ்நாட்டு மக்களின் ஒற்றுமை, சுயமரியாதை மற்றும் கூட்டு முன்னேற்றத்தை அடித்தளமாகக் கொண்டு செயல்படுகிறது.'
              : INTRODUCTION_CONTENT.secondaryNote}
          </p>

          <ul className="intro-reveal mt-6 space-y-3">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-[#4A1C1C]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D71920]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
