import { MapPin, Mail, Share2, Camera, Play, Globe, Sparkles } from 'lucide-react';
import { BRAND, FOOTER_CONTENT } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

const SOCIAL_ICONS = {
  Share2,
  Camera,
  Play,
  Globe,
};

/**
 * Contact Page View (White, Red & Gold)
 * Purely static/presentational — no backend, database, or auth.
 */
export default function ContactSection() {
  const { isTamil } = useLanguage();
  return (
    <section
      id="contact"
      className="relative min-h-[75vh] overflow-hidden bg-white pt-28 pb-24 sm:pt-32 sm:pb-32"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 25%, rgba(255, 214, 0, 0.16) 0%, transparent 45%), radial-gradient(circle at 15% 80%, rgba(215, 25, 32, 0.08) 0%, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D71920]/30 bg-[#FFFDF8] px-4 py-1 font-display text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#D71920]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isTamil ? 'தொடர்பு கொள்ள' : 'CONNECT WITH US'}</span>
          </span>
          <h1 className="font-display mt-3 text-3xl font-black uppercase tracking-wider text-[#8B0000] sm:text-5xl">
            {isTamil ? (
              <>
                எங்களுடன் <span className="text-[#D49B00]">இணையுங்கள்</span>
              </>
            ) : (
              <>
                GET IN <span className="text-[#D49B00]">TOUCH</span>
              </>
            )}
          </h1>
          <p className="font-tamil mt-3 text-base font-medium text-[#4A1C1C]">
            தமிழக வெற்றிக் கழகம் — டிஜிட்டல் போஸ்டர் தொடர்புப் பக்கம்
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border-2 border-[#D71920]/25 bg-[#FFFDF8] p-8 shadow-[0_12px_36px_rgba(139,0,0,0.08)]">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFD600] bg-tvk-red-gradient text-[#FFD600]">
              <MapPin className="h-6 w-6" />
            </div>
            <h2 className="font-display text-xl font-black text-[#8B0000]">
              {BRAND.fullName}
            </h2>
            <p className="font-tamil mt-1 text-sm font-bold text-[#B8860B]">
              {BRAND.tamilName}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#3D1C1C]">
              Tamil Nadu, India — Digital Campaign &amp; Poster Showcase Edition.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[#FFD600] bg-tvk-red-gradient p-8 text-white shadow-[0_16px_40px_rgba(215,25,32,0.22)]">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FFD600] bg-white/15 text-[#FFD600]">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="font-display text-xl font-black text-[#FFD600]">
              OFFICIAL CHANNELS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              Follow official updates and visual releases across social platforms.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {FOOTER_CONTENT.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon] || Globe;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/60 bg-white/15 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FFD600] hover:text-[#8B0000]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
