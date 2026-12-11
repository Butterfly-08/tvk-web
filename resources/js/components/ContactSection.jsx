import { MapPin, Mail, Share2, Camera, Play, Globe } from 'lucide-react';
import { BRAND, FOOTER_CONTENT } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

const SOCIAL_ICONS = {
  Share2,
  Camera,
  Play,
  Globe,
};

export default function ContactSection() {
  const { isTamil } = useLanguage();

  return (
    <section id="contact" className="overflow-x-clip bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="up" className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 shadow-sm">
            <img
              src={BRAND.logoUrl}
              alt="TVK Logo"
              className="h-5 w-5 rounded-full object-contain"
            />
            <span className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              {isTamil ? 'தொடர்பு கொள்ள' : 'Contact'}
            </span>
          </div>
          <h1 className="font-tamil text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            {isTamil
              ? 'தமிழக வெற்றிக் கழகத்துடன் இணையுங்கள்'
              : 'Connect With Tamilaga Vettri Kazhagam'}
          </h1>
          <p className="font-tamil mt-3 text-base leading-relaxed text-neutral-600">
            {isTamil
              ? 'தலைமை அலுவலகம், மாவட்ட அளவிலான மக்கள் நலப் பணிகள் மற்றும் அதிகாரப்பூர்வ அறிவிப்புகள் குறித்த விவரங்கள்.'
              : 'Headquarters information, district outreach details, and official communication channels across Tamil Nadu.'}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Headquarters Card */}
          <Reveal variant="left" delay={80} className="flex">
            <div className="w-full rounded-2xl border border-neutral-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#C8102E] text-white">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="font-tamil mt-4 text-lg font-bold text-neutral-900">
                {isTamil ? 'கழக தலைமை அலுவலகம்' : 'State Headquarters'}
              </h2>
              <p className="font-tamil mt-1 text-sm font-semibold text-[#C8102E]">
                {isTamil ? BRAND.tamilName : BRAND.fullName}
              </p>
              <p className="font-tamil mt-3 text-sm leading-relaxed text-neutral-600">
                {isTamil
                  ? 'பனையூர், கிழக்கு கடற்கரை சாலை (ECR), சென்னை, தமிழ்நாடு.'
                  : 'Panaiyur, East Coast Road (ECR), Chennai, Tamil Nadu, India.'}
              </p>
              <p className="font-tamil mt-4 border-t border-neutral-200 pt-4 text-xs text-neutral-500">
                {isTamil
                  ? 'தமிழ்நாட்டின் 38 மாவட்டங்களிலும் கிளை மற்றும் மாவட்டப் பொறுப்பாளர்கள் மூலம் மக்கள் நலப் பணிகள் நடைபெற்று வருகின்றன.'
                  : 'District and booth-level volunteer teams are active across all 38 districts of Tamil Nadu.'}
              </p>
            </div>
          </Reveal>

          {/* Official Channels Card */}
          <Reveal variant="right" delay={140} className="flex">
            <div className="w-full rounded-2xl border border-neutral-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#FACC15] text-neutral-900">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="font-tamil mt-4 text-lg font-bold text-neutral-900">
                {isTamil ? 'அதிகாரப்பூர்வ தளங்கள்' : 'Official Channels'}
              </h2>
              <p className="font-tamil mt-2 text-sm leading-relaxed text-neutral-600">
                {isTamil
                  ? 'கழகத்தின் அதிகாரப்பூர்வ செய்திகள், அறிவிப்புகள் மற்றும் மாநாட்டுப் பதிவுகளைப் பின்தொடரவும்.'
                  : 'Follow verified updates, policy statements, and public outreach announcements across official social channels.'}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {FOOTER_CONTENT.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon] || Globe;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8102E] hover:text-[#C8102E]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="font-tamil">
                        {isTamil ? social.tamilLabel : social.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
