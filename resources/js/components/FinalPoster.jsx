import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import StarBorder from './StarBorder';
import MaskedHeading from './MaskedHeading';
import { BRAND, FINAL_POSTER_CONTENT } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

/**
 * Section 8: Final Poster Section (White, Red & Gold Theatrical Finale)
 */
export default function FinalPoster() {
  const { isTamil } = useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="final-poster"
      className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-white py-24 sm:py-32"
    >
      {/* Warm Gold & Crimson Atmospheric Backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 214, 0, 0.24) 0%, rgba(215, 25, 32, 0.1) 42%, #FFFFFF 82%)',
        }}
        aria-hidden="true"
      />

      <ParticleCanvas className="absolute inset-0 z-[1] opacity-70" density={40} />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Centered Final Poster Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-8 h-52 w-52 overflow-hidden rounded-3xl border-4 border-[#FFD600] bg-white p-1.5 shadow-[0_24px_60px_rgba(215,25,32,0.22)] sm:h-64 sm:w-64"
        >
          <img
            src={BRAND.finalPosterImageUrl}
            alt="Tamilaga Vettri Kazhagam Final Poster"
            className="h-full w-full rounded-2xl object-cover object-top"
          />
        </motion.div>

        <MaskedHeading
          text={isTamil ? BRAND.tamilName : FINAL_POSTER_CONTENT.heading}
          tag="h2"
          src={BRAND.officialFlagUrl}
          fillScale={1.25}
          parallax={26}
          brightness={1.15}
          saturation={1.3}
          reveal="rise"
          trigger="view"
          outline
          outlineColor="#D71920"
          outlineWidth={1.4}
          weight={900}
          textScale={0.055}
          className="font-display uppercase"
        />

        <p className="font-tamil mt-4 text-2xl font-extrabold text-[#D71920] sm:text-3xl">
          {FINAL_POSTER_CONTENT.tamilLine}
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-relaxed text-[#4A1C1C] sm:text-base">
          {isTamil
            ? 'வெள்ளை, சிவப்பு மற்றும் பொன் நிறங்களில் ஒற்றுமை, கண்ணியம் மற்றும் தமிழ்நாட்டின் ஒளிமயமான எதிர்காலத்தைக் கொண்டாடும் டிஜிட்டல் போஸ்டர்.'
            : FINAL_POSTER_CONTENT.closingMessage}
        </p>

        <div className="mt-10 flex justify-center">
          <StarBorder
            onClick={scrollToTop}
            theme="light"
            color="#D71920"
            trailColor="#FFD600"
            backgroundColor="#FFD600"
            textColor="#8B0000"
            borderColor="rgba(215, 25, 32, 0.55)"
            thickness={2}
            radius={999}
            stars={2}
            sparkle
            className="!px-8 !py-4 font-display text-xs font-black uppercase tracking-[0.22em] shadow-[0_10px_30px_rgba(255,214,0,0.45)]"
          >
            <span>{isTamil ? 'மேலே செல்ல' : FINAL_POSTER_CONTENT.ctaLabel}</span>
            <ArrowUp className="h-4 w-4" />
          </StarBorder>
        </div>
      </div>
    </section>
  );
}
