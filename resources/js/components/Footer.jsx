import { ArrowUp, Share2, Camera, Play, Globe } from 'lucide-react';
import { BRAND, FOOTER_CONTENT } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

const SOCIAL_ICONS = {
  Share2,
  Camera,
  Play,
  Globe,
};

/**
 * Section 9: Compact Social Media Footer
 * White background with Red & Gold top border.
 */
export default function Footer() {
  const { isTamil } = useLanguage();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="border-t-4 border-[#D71920] bg-white py-10 text-[#1A0808] shadow-[0_-8px_30px_rgba(215,25,32,0.06)]"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        {/* Left: TVK Logo + Organization Name */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#FFD600] bg-tvk-red-gradient">
            <span className="font-display text-xs font-black tracking-wider text-[#FFD600]">
              {BRAND.shortName}
            </span>
          </div>
          <div>
            <p className="font-display text-xs font-black uppercase tracking-[0.18em] text-[#8B0000]">
              {isTamil ? BRAND.tamilName : BRAND.fullName}
            </p>
            <p className="text-[11px] font-medium text-[#4A1C1C]">
              {isTamil
                ? '© 2026 தமிழக வெற்றிக் கழகம் டிஜிட்டல் போஸ்டர். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
                : FOOTER_CONTENT.copyright}
            </p>
          </div>
        </div>

        {/* Center/Right: Social Links + Back to Top */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2.5">
            {FOOTER_CONTENT.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon] || Globe;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#D71920]/35 bg-white text-[#8B0000] transition-colors hover:border-[#FFD600] hover:bg-[#D71920] hover:text-[#FFD600]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#D71920] bg-tvk-yellow-gradient px-4 py-2 font-display text-[11px] font-black uppercase tracking-[0.16em] text-[#8B0000] transition-transform hover:scale-105"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
