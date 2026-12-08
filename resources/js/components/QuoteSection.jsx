import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { QUOTE_CONTENT } from '../data/posterContent';
import AnimatedContent from './AnimatedContent';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 6: Cinematic Quote Section
 * Pure White background with Crimson Red & Royal Gold framed quote card.
 */
export default function QuoteSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.quote-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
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
      id="quote"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <AnimatedContent distance={60} scale={0.96} duration={0.85} blur={4} threshold={0.15}>
          <div className="rounded-3xl border-4 border-[#D71920] bg-white p-2 shadow-[0_24px_60px_rgba(215,25,32,0.12)]">
          <div className="rounded-2xl border-2 border-[#FFD600] bg-white px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="quote-reveal mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FFD600] bg-tvk-red-gradient text-[#FFD600]">
              <Quote className="h-5 w-5" />
            </div>

            <p className="quote-reveal font-display text-xs font-extrabold uppercase tracking-[0.32em] text-[#D71920]">
              {QUOTE_CONTENT.eyebrow}
            </p>

            <blockquote className="quote-reveal font-tamil mt-6 text-3xl font-black leading-[1.35] text-[#8B0000] sm:text-5xl">
              <span>{QUOTE_CONTENT.quoteBeforeHighlight} </span>
              <span className="text-[#D49B00]">
                {QUOTE_CONTENT.quoteHighlight}
              </span>{' '}
              <span>{QUOTE_CONTENT.quoteAfterHighlight}</span>
            </blockquote>

            <p className="quote-reveal font-display mt-8 text-xs font-extrabold uppercase tracking-[0.26em] text-[#B8860B]">
              {QUOTE_CONTENT.attribution}
            </p>
          </div>
        </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
