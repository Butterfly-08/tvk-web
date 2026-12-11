import { BRAND } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function FlagShowcase() {
  const { isTamil } = useLanguage();

  const symbols = [
    {
      label: isTamil ? 'செந்நிறம்' : 'Crimson Red',
      swatch: 'bg-[#C8102E]',
      text: isTamil
        ? 'மக்கள் நலனுக்கான உறுதி, துணிவு மற்றும் சமூக நீதிக்கான போராட்டத்தைக் குறிக்கிறது.'
        : 'Stands for courage, resolve, and a firm stand for social justice.',
    },
    {
      label: isTamil ? 'மஞ்சள் நிறம்' : 'Golden Yellow',
      swatch: 'bg-[#FACC15]',
      text: isTamil
        ? 'தமிழர் பண்பாடு, ஒற்றுமை, நம்பிக்கை மற்றும் வளமான எதிர்காலத்தை உணர்த்துகிறது.'
        : 'Represents Tamil cultural heritage, optimism, and shared prosperity.',
    },
    {
      label: isTamil ? 'வாகை மலர் & இரு யானைகள்' : 'Vaagai Flower & Twin Elephants',
      swatch: 'bg-neutral-900',
      text: isTamil
        ? 'சங்க இலக்கிய வெற்றியின் சின்னமான வாகை மலரும், மக்களைக் காக்கும் வலிமையின் அடையாளமான இரு போர் யானைகளும்.'
        : 'The classical Tamil Vaagai flower of righteous victory flanked by twin elephants symbolizing strength and protection.',
    },
  ];

  return (
    <section
      id="flag-showcase"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Full Uncropped Flag Poster in Creative Offset Gallery Frame */}
          <Reveal variant="left" className="pr-3 pb-3 sm:pr-0 sm:pb-0 lg:col-span-5">
            <div className="group relative mx-auto max-w-md">
              <div
                className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-[#FACC15] transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2.5 shadow-md shadow-neutral-900/5">
                <div className="overflow-hidden rounded-xl border-l-4 border-[#C8102E]">
                  <img
                    src={BRAND.officialFlagUrl}
                    alt="Tamilaga Vettri Kazhagam Flag"
                    loading="lazy"
                    className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Real Human Flag Symbolism Explanation */}
          <div className="lg:col-span-7">
            <Reveal variant="up">
              <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                {isTamil ? 'கழகக் கொடி' : 'The Party Flag'}
              </p>
              <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                {isTamil
                  ? 'வாகை மலரும் இரு யானைகளும்'
                  : 'Symbol of Strength, Heritage & Victory'}
              </h2>
              <p className="font-tamil mt-4 text-base leading-relaxed text-neutral-700">
                {isTamil
                  ? '2024 ஆகஸ்ட் மாதம் பனையூரில் அறிமுகப்படுத்தப்பட்ட தமிழக வெற்றிக் கழகக் கொடி, தமிழ் மரபையும் மக்களின் ஒற்றுமையையும் பிரதிபலிக்கிறது.'
                  : 'Unveiled in August 2024, the Tamilaga Vettri Kazhagam flag brings together Sangam Tamil heritage and a pledge to stand firmly for the people.'}
              </p>
            </Reveal>

            <div className="mt-6 space-y-4">
              {symbols.map((item, idx) => (
                <Reveal key={item.label} variant="up" delay={idx * 90}>
                  <div className="flex items-start gap-3.5 rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8102E] hover:shadow-sm">
                    <span
                      className={`mt-1 h-3.5 w-3.5 shrink-0 rounded-full ${item.swatch}`}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-tamil text-sm font-bold text-neutral-900">
                        {item.label}
                      </h3>
                      <p className="font-tamil mt-1 text-sm leading-relaxed text-neutral-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
