import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function FinalPoster({ onOpenDownload }) {
  const { isTamil } = useLanguage();

  return (
    <section
      id="final-poster"
      className="relative overflow-hidden bg-[#A01616] text-white"
    >
      {/* Subtle Crowd Silhouette Backdrop on Bottom Right */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 opacity-[0.14]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="h-full w-full">
          <path
            fill="#4A0404"
            d="M0,200 L0,145 Q40,120 75,142 T150,138 T220,145 T300,135 T380,146 T460,132 T540,144 T620,130 T700,142 T780,136 T860,144 T940,128 T1020,142 T1100,134 T1180,145 T1260,132 T1340,140 T1440,135 L1440,200 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
          {/* Left Side: Seamless Silk Waving TVK Flag + Waving Leader Artwork */}
          <div className="relative order-2 flex items-end justify-start self-end lg:order-1 lg:col-span-5">
            <img
              src={BRAND.joinMovementUrl}
              alt={isTamil ? BRAND.tamilName : BRAND.fullName}
              loading="lazy"
              className="block h-auto w-[90%] max-w-[360px] select-none sm:max-w-[440px] lg:w-full lg:max-w-[560px]"
            />
          </div>

          {/* Right Side: Join the Movement Copy + Yellow Download Button */}
          <Reveal
            variant="up"
            className="order-1 flex flex-col justify-center px-5 pt-10 pb-4 sm:px-10 lg:order-2 lg:col-span-7 lg:py-14 lg:pr-14 xl:pr-20"
          >
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
                {isTamil ? 'இயக்கத்தில் இணையுங்கள்' : 'Join the movement'}
              </h2>

              <p className="font-tamil mt-4 text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-lg">
                {isTamil
                  ? 'எல்லோருக்கும் எல்லாம் கிடைக்க வேண்டும் என்ற உயர்ந்த நோக்கத்தோடு, மக்களுக்காக, மக்களுடன், மக்களில் ஒருவராக மக்கள் மைய அரசியலை முன்னெடுக்கிறது தமிழக வெற்றிக் கழகம். இந்த மாற்றத்தின் பயணத்தில் நீங்களும் இணைந்து உங்கள் பங்களிப்பை வழங்குங்கள்.'
                  : 'Driven by the core vision that everyone deserves everything, Tamilaga Vettri Kazhagam works to advance people-centric politics — for the people, with the people, as one among the people. Be a part of this movement — join the party today and make your contribution count.'}
              </p>

              {/* Yellow-Gold Download Button -> Full Width on Small Phones, Right-Aligned on Desktop */}
              <div className="mt-6 flex justify-start sm:mt-7 sm:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenDownload && onOpenDownload()}
                  className="tvk-btn-sheen group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#FACC15] px-5 py-3 font-tamil text-base font-extrabold text-[#7A0B0E] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE047] sm:w-auto"
                >
                  <span>{isTamil ? 'பதிவிறக்கம்' : 'Download'}</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/55 text-[#7A0B0E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.75]" />
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
