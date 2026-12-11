import { BRAND, FOOTER_CONTENT, NAV_LINKS } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ onNavigate }) {
  const { isTamil } = useLanguage();

  return (
    <footer id="footer" className="border-t border-neutral-200 bg-white text-neutral-900">
      <div className="h-1 w-full tvk-flag-bar" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center">
          {/* Brand + Copyright */}
          <div className="group flex items-center gap-3 lg:col-span-4">
            <img
              src={BRAND.logoUrl}
              alt="TVK Logo"
              className="h-11 w-11 shrink-0 rounded-full border border-neutral-200 bg-white object-contain shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6"
            />
            <div>
              <p className="font-tamil text-sm font-extrabold text-neutral-900">
                {isTamil ? BRAND.tamilName : BRAND.fullName}
              </p>
              <p className="font-tamil text-xs text-neutral-500">
                {isTamil ? FOOTER_CONTENT.copyrightTa : FOOTER_CONTENT.copyrightEn}
              </p>
            </div>
          </div>

          {/* Quick Links (Common Menu Words Always in English) */}
          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:col-span-3 lg:justify-center"
            aria-label="Footer Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate(link.id);
                }}
                className="text-xs font-semibold text-neutral-600 transition-colors hover:text-[#C8102E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* RabbitQR Contact Details — Compact & Ordered */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="font-tamil text-[11px] leading-snug text-neutral-600">
              <p className="mb-1 text-xs font-extrabold text-neutral-900">RabbitQR</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-2.5 gap-y-0.5">
                <dt className="font-semibold text-neutral-800">
                  {isTamil ? 'முகவரி:' : 'Address:'}
                </dt>
                <dd>{isTamil ? 'கோயம்புத்தூர், தமிழ்நாடு' : 'Coimbatore, Tamil Nadu'}</dd>

                <dt className="font-semibold text-neutral-800">
                  {isTamil ? 'தொலைபேசி:' : 'Phone:'}
                </dt>
                <dd>
                  <a
                    href="tel:+918148341267"
                    className="font-semibold text-[#C8102E] hover:underline"
                  >
                    +91 81483 41267
                  </a>
                </dd>

                <dt className="font-semibold text-neutral-800">
                  {isTamil ? 'மின்னஞ்சல்:' : 'Email:'}
                </dt>
                <dd>
                  <a
                    href="mailto:tvkposters@gmail.com"
                    className="font-semibold text-[#C8102E] hover:underline"
                  >
                    tvkposters@gmail.com
                  </a>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
