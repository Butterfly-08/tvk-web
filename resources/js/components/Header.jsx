import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Globe } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import StarBorder from './StarBorder';

/**
 * Floating sticky header: White background with Red & Gold border.
 * Gold Download button sits prominently on the top-right of the menu bar.
 * Menu bar options always remain in English even when Tamil is selected.
 */
export default function Header({ activePage = 'home', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(link.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 border-t-4 border-[#FFD600] border-b-2 border-b-[#D71920] ${
        scrolled ? 'h-16 shadow-[0_8px_30px_rgba(215,25,32,0.14)]' : 'h-20 shadow-sm'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: TVK Logo + Organization Name (English) */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, { id: 'home' })}
          className="group flex items-center gap-3 focus-visible:outline-[#D71920]"
          aria-label="TVK Home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#FFD600] bg-tvk-red-gradient shadow-[0_4px_14px_rgba(215,25,32,0.3)] transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-sm font-black tracking-wider text-[#FFD600]">
              TVK
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xs font-black tracking-[0.15em] text-[#8B0000] sm:text-sm">
              {BRAND.fullName}
            </span>
            <span className="font-body text-[10px] font-bold tracking-[0.2em] text-[#B8860B]">
              {BRAND.subtitle}
            </span>
          </div>
        </a>

        {/* Right: Desktop Navigation (English) + Language Toggle + Top-Right Gold Download Button */}
        <div className="flex items-center gap-3 lg:gap-5">
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`group relative py-1 text-sm font-bold tracking-wide transition-colors ${
                    isActive ? 'text-[#D71920]' : 'text-[#1A0808] hover:text-[#D71920]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#D71920] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Language Switcher: EN / தமிழ் */}
          <div
            className="inline-flex items-center rounded-full border border-[#D71920]/40 bg-white p-0.5 shadow-sm"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#D71920] sm:block" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2 py-1 font-display text-[10px] font-black transition-colors sm:px-2.5 sm:text-[11px] ${
                lang === 'en'
                  ? 'bg-[#D71920] text-[#FFD600]'
                  : 'text-[#4A1C1C] hover:text-[#D71920]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ta')}
              className={`rounded-full px-2 py-1 font-tamil text-[10px] font-bold transition-colors sm:px-2.5 sm:text-[11px] ${
                lang === 'ta'
                  ? 'bg-[#D71920] text-[#FFD600]'
                  : 'text-[#4A1C1C] hover:text-[#D71920]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          {/* Top-Right Gold Download Button with StarBorder (always visible on menu bar right side) */}
          <StarBorder
            as="a"
            href={BRAND.leaderImageUrl}
            download="TVK-Official-Poster.jpg"
            theme="light"
            color="#D71920"
            trailColor="#FFD600"
            backgroundColor="#FFD600"
            textColor="#8B0000"
            borderColor="rgba(215, 25, 32, 0.55)"
            thickness={2}
            radius={999}
            duration={3.5}
            stars={2}
            sparkle
            className="!px-4 !py-1.5 font-display text-[11px] font-black uppercase tracking-wider shadow-[0_4px_16px_rgba(255,214,0,0.45)] sm:!px-5 sm:!py-2 sm:text-xs sm:tracking-widest"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>Download</span>
          </StarBorder>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#D71920]/40 bg-white text-[#8B0000] transition-colors hover:bg-[#D71920] hover:text-white lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Menu options stay in English) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="border-b-2 border-[#D71920] bg-white px-6 pb-6 pt-4 shadow-xl lg:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`border-b border-[#D71920]/15 pb-2.5 text-base font-bold tracking-wide transition-colors ${
                      isActive ? 'text-[#D71920]' : 'text-[#1A0808] hover:text-[#D71920]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
