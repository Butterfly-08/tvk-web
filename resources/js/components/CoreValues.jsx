import { CORE_VALUES } from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function CoreValues() {
  const { isTamil } = useLanguage();

  return (
    <section
      id="values"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <Reveal variant="up" className="max-w-2xl">
          <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
            {isTamil ? 'முதன்மைக் கொள்கைகள்' : 'Core Ideology'}
          </p>
          <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            {isTamil
              ? 'தமிழ்நாட்டின் முன்னேற்றத்திற்கான நான்கு தூண்கள்'
              : 'Four Commitments to the People of Tamil Nadu'}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((item, idx) => (
            <Reveal key={item.id} variant="up" delay={idx * 90} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8102E] hover:shadow-lg">
                {/* Crisp Red/Yellow Alternating Accent Strip */}
                <div
                  className={`h-1.5 w-full ${idx % 2 === 0 ? 'bg-[#C8102E]' : 'bg-[#FACC15]'}`}
                  aria-hidden="true"
                />

                {/* Full Uncropped Vertical Poster Frame */}
                <div className="bg-white p-3 pb-0">
                  <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                    <img
                      src={item.imageUrl}
                      alt={isTamil ? item.tamilTitle : item.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-tamil text-base font-bold text-neutral-900">
                    {isTamil ? item.tamilTitle : item.title}
                  </h3>
                  <p className="font-tamil mt-2 text-sm leading-relaxed text-neutral-600">
                    {isTamil ? item.tamilDescription : item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
