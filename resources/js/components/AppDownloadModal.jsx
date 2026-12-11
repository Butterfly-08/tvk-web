import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { APP_STORE_LINKS, BRAND } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

export default function AppDownloadModal({ isOpen, onClose }) {
  const { isTamil } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isTamil ? 'செயலியைப் பதிவிறக்கம் செய்க' : 'Download App'}
    >
      <div
        className="tvk-modal-in relative w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100"
          aria-label="Close download modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* TVK Circular Logo */}
        <img
          src={BRAND.logoUrl}
          alt="TVK Logo"
          className="mx-auto h-20 w-20 rounded-full border-2 border-[#C8102E] bg-white p-1 object-contain shadow-sm"
        />

        <h3 className="font-tamil mt-4 text-xl font-extrabold text-neutral-900 sm:text-2xl">
          {isTamil ? 'TVK செயலியைப் பதிவிறக்கம் செய்க' : 'Download the TVK App'}
        </h3>
        <p className="font-tamil mt-2 text-sm leading-relaxed text-neutral-600">
          {isTamil
            ? 'உங்கள் மொபைலுக்கு ஏற்ற தளத்தைத் தேர்ந்தெடுத்து Google Play Store அல்லது App Store-லிருந்து பதிவிறக்கம் செய்யுங்கள்.'
            : 'Choose your mobile platform below to download directly from Google Play Store or Apple App Store.'}
        </p>

        {/* Store Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          {/* Google Play Store */}
          <a
            href={APP_STORE_LINKS.googlePlay}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl bg-neutral-900 px-5 py-3.5 text-left text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-md"
          >
            <div className="flex items-center gap-3.5">
              {/* Google Play Triangle SVG */}
              <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
                <path fill="#34A853" d="M3.61 1.814L13.793 12 3.61 22.186a1.96 1.96 0 0 1-.61-1.424V3.238c0-.55.228-1.055.61-1.424z" />
                <path fill="#FBBC04" d="M17.204 8.59L13.793 12l3.411 3.41 3.854-2.186c.756-.428.756-1.52 0-1.948L17.204 8.59z" />
                <path fill="#4285F4" d="M3.61 1.814A1.99 1.99 0 0 1 5.022 1.25c.356 0 .713.093 1.038.278l11.144 7.062L13.793 12 3.61 1.814z" />
                <path fill="#EA4335" d="M13.793 12l3.411 3.41-11.144 7.062a2.05 2.05 0 0 1-1.038.278 1.99 1.99 0 0 1-1.412-.564L13.793 12z" />
              </svg>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-300">
                  {isTamil ? 'ஆண்ட்ராய்டு' : 'Get it on'}
                </span>
                <span className="font-display text-base font-extrabold leading-tight">
                  Google Play Store
                </span>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#FACC15]" />
          </a>

          {/* Apple App Store */}
          <a
            href={APP_STORE_LINKS.appStore}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl border-2 border-neutral-900 bg-white px-5 py-3.5 text-left text-neutral-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-50 hover:shadow-md"
          >
            <div className="flex items-center gap-3.5">
              {/* Apple Logo SVG */}
              <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 fill-current" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.08.08 2.16-.53 2.83-1.34z" />
              </svg>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  {isTamil ? 'ஐபோன் / iOS' : 'Download on the'}
                </span>
                <span className="font-display text-base font-extrabold leading-tight">
                  App Store
                </span>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#C8102E]" />
          </a>
        </div>
      </div>
    </div>
  );
}
