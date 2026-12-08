import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, BookOpen, HeartHandshake, Compass } from 'lucide-react';
import { CORE_VALUES } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import AnimatedContent from './AnimatedContent';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Users,
  BookOpen,
  HeartHandshake,
  Compass,
};

const TAMIL_DESC = {
  'social-responsibility':
    'ஒவ்வொரு பகுதியிலும் குடிமை விழிப்புணர்வு, சமூகப் பங்கேற்பு மற்றும் பரஸ்பர மரியாதையை ஊக்குவித்தல்.',
  education:
    'எதிர்கால தலைமுறையை வலுப்படுத்த அணுகக்கூடிய தரமான கல்வியை அடித்தளமாகக் கொள்ளுதல்.',
  'public-welfare':
    'அன்றாட மக்களின் நல்வாழ்வு, கண்ணியம் மற்றும் அத்தியாவசிய மக்கள் ஆதரவை முதன்மைப்படுத்துதல்.',
  development:
    'நிலையான பிராந்திய முன்னேற்றம், இளைஞர் வாய்ப்புகள் மற்றும் சமச்சீர் கட்டமைப்பை ஆதரித்தல்.',
};

/**
 * Section 5: Core Values Showcase with Split Card Visuals (White, Red & Gold)
 */
export default function CoreValues() {
  const sectionRef = useRef(null);
  const { isTamil } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.value-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="values"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(255, 214, 0, 0.16) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(215, 25, 32, 0.08) 0%, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="font-display text-xs font-extrabold uppercase tracking-[0.3em] text-[#D71920]">
            {isTamil ? 'வழிகாட்டும் கொள்கைகள்' : 'GUIDING PRINCIPLES'}
          </p>
          <h2 className="font-display mt-3 text-3xl font-black uppercase tracking-wider text-[#8B0000] sm:text-5xl">
            {isTamil ? (
              <>
                முதன்மை <span className="text-[#D49B00]">மதிப்புகள்</span>
              </>
            ) : (
              <>
                CORE <span className="text-[#D49B00]">VALUES</span>
              </>
            )}
          </h2>
        </div>

        <AnimatedContent
          distance={70}
          direction="vertical"
          duration={0.8}
          blur={4}
          stagger={0.12}
          threshold={0.1}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CORE_VALUES.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Compass;
            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="value-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#D71920]/20 bg-white shadow-[0_12px_36px_rgba(139,0,0,0.08)] transition-colors hover:border-[#FFD600]"
              >
                {/* Split Card Visual Header */}
                <div className="relative h-40 w-full overflow-hidden bg-[#1A0808]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${item.imagePosition}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#8B0000]/85 via-[#8B0000]/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFD600] bg-tvk-red-gradient text-[#FFD600] shadow-md">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xl font-black text-[#FFD600]">
                      {item.accent}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-[#8B0000]">
                      {isTamil ? item.tamilTitle : item.title}
                    </h3>
                    <p className="font-tamil mt-1 text-sm font-bold text-[#B8860B]">
                      {isTamil ? item.title : item.tamilTitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#3D1C1C]">
                      {isTamil ? TAMIL_DESC[item.id] || item.description : item.description}
                    </p>
                  </div>

                  <div className="mt-6 h-[3px] w-10 rounded-full bg-[#D71920] transition-all duration-300 group-hover:w-full group-hover:bg-[#FFD600]" />
                </div>
              </motion.article>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
