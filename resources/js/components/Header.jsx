import { useEffect, useRef, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

export default function Header({ activePage = 'home', onNavigate, onOpenDownload }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef(null);
  const { lang, setLang, isTamil } = useLanguage();

  /* Zero-re-render 60fps reading progress bar using rAF + transform */
  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activePage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(link.id);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-200 bg-white">
      {/* Crisp TVK Flag Top Accent + Live Scroll Progress Indicator */}
      <div className="relative h-1 w-full bg-neutral-100" aria-hidden="true">
        <div className="h-full w-full tvk-flag-bar opacity-30" />
        <div
          ref={progressRef}
          className="absolute inset-0 origin-left tvk-flag-bar"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-10 xl:px-12">
        {/* Brand Identity with Uploaded Circular TVK Logo */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, { id: 'home' })}
          className="group flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:gap-3 focus-visible:outline-[#C8102E]"
          aria-label="TVK Home"
        >
          <img
            src={BRAND.logoUrl}
            alt="TVK Logo"
            className="h-9 w-9 shrink-0 rounded-full border border-neutral-200 bg-white object-contain shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6 sm:h-11 sm:w-11"
          />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-xs font-extrabold tracking-tight text-neutral-900 sm:text-[15px]">
              {isTamil ? BRAND.tamilName : BRAND.fullName}
            </span>
            <span className="truncate font-tamil text-[10px] font-medium text-neutral-500 sm:text-[11px]">
              {isTamil ? BRAND.mottoTamil : BRAND.mottoEnglish}
            </span>
          </div>
        </a>

        {/* Desktop Nav (Common Menu Words Always in English) + Language Toggle + Download */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-6">
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`group relative py-1 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#C8102E]'
                      : 'text-neutral-700 hover:text-[#C8102E]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-[#C8102E] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Clean Language Toggle */}
          <div
            className="inline-flex items-center rounded-md border border-neutral-200 bg-white p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded px-2 py-1 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-xs ${
                lang === 'en'
                  ? 'bg-[#C8102E] text-white'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ta')}
              className={`rounded px-2 py-1 font-tamil text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-xs ${
                lang === 'ta'
                  ? 'bg-[#C8102E] text-white'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              தமிழ்
            </button>
          </div>

          {/* Top-Right Download Button -> Opens Google Play Store & App Store Chooser */}
          <button
            type="button"
            onClick={() => onOpenDownload && onOpenDownload()}
            className="tvk-btn-sheen hidden items-center gap-1.5 rounded-md bg-[#FACC15] px-4 py-2 text-xs font-bold text-neutral-900 transition-colors hover:bg-[#EAB308] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="tvk-modal-in max-h-[calc(100vh-4.25rem)] overflow-y-auto border-t border-neutral-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`rounded-lg px-3.5 py-3 text-base font-semibold ${
                    isActive
                      ? 'bg-neutral-100 text-[#C8102E]'
                      : 'text-neutral-800 hover:bg-neutral-50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (onOpenDownload) onOpenDownload();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FACC15] px-4 py-3 text-sm font-bold text-neutral-900"
            >
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
