import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const SEO_META = {
  home: {
    en: {
      title: 'TVK | Tamilaga Vettri Kazhagam — White, Red & Gold Digital Poster',
      description:
        'Explore the Tamilaga Vettri Kazhagam (TVK) digital poster experience in White, Crimson Red, and Royal Gold — vision, flag showcase, blog, and gallery.',
    },
    ta: {
      title: 'தமிழக வெற்றிக் கழகம் (TVK) | டிஜிட்டல் போஸ்டர் இணையதளம்',
      description:
        'மக்களுக்காக... மக்களுடன்... தமிழக வெற்றிக் கழகத்தின் வெள்ளை, சிவப்பு மற்றும் பொன் நிற டிஜிட்டல் போஸ்டர், கொள்கைகள், வலைப்பதிவு மற்றும் காட்சியகம்.',
    },
  },
  about: {
    en: {
      title: 'About TVK | Tamilaga Vettri Kazhagam',
      description:
        'Learn about Tamilaga Vettri Kazhagam (TVK), its founding principles, flag identity, and public welfare focus.',
    },
    ta: {
      title: 'அறிமுகம் | தமிழக வெற்றிக் கழகம் (TVK)',
      description:
        'தமிழக வெற்றிக் கழகத்தின் அறிமுகம், கொடி அடையாளம் மற்றும் மக்கள் நலக் கொள்கைகள்.',
    },
  },
  vision: {
    en: {
      title: 'Vision & Core Values | Tamilaga Vettri Kazhagam (TVK)',
      description:
        'Discover TVK’s core values: Social Responsibility, Education, Public Welfare, and Balanced Development.',
    },
    ta: {
      title: 'தொலைநோக்கு & மதிப்புகள் | தமிழக வெற்றிக் கழகம் (TVK)',
      description:
        'சமூகப் பொறுப்பு, கல்வி மேம்பாடு, மக்கள் நலன் மற்றும் வளர்ச்சிப் பாதை குறித்த முதன்மை மதிப்புகள்.',
    },
  },
  blog: {
    en: {
      title: 'TVK Blog & Editorial Stories | Tamilaga Vettri Kazhagam',
      description:
        'Read bilingual English and Tamil editorial articles on public welfare, youth education, and Tamil Nadu heritage.',
    },
    ta: {
      title: 'TVK வலைப்பதிவு | தமிழக வெற்றிக் கழகம்',
      description:
        'மக்கள் நலன், கல்வி மற்றும் சமூக முன்னேற்றம் குறித்த தமிழ் மற்றும் ஆங்கில கட்டுரைகள்.',
    },
  },
  gallery: {
    en: {
      title: 'Poster Gallery | Tamilaga Vettri Kazhagam (TVK)',
      description:
        'Browse curated TVK digital posters, campaign visuals, and flag showcases in high resolution.',
    },
    ta: {
      title: 'போஸ்டர் காட்சியகம் | தமிழக வெற்றிக் கழகம் (TVK)',
      description:
        'தேர்ந்தெடுக்கப்பட்ட தமிழக வெற்றிக் கழக டிஜிட்டல் போஸ்டர்கள் மற்றும் காட்சித் தொகுப்பு.',
    },
  },
  contact: {
    en: {
      title: 'Contact & Channels | Tamilaga Vettri Kazhagam (TVK)',
      description:
        'Connect with Tamilaga Vettri Kazhagam digital poster channels and community updates.',
    },
    ta: {
      title: 'தொடர்பு கொள்ள | தமிழக வெற்றிக் கழகம் (TVK)',
      description:
        'தமிழக வெற்றிக் கழகத்தின் அதிகாரப்பூர்வ சமூக ஊடக இணைப்புகள் மற்றும் தொடர்பு விவரங்கள்.',
    },
  },
};

/**
 * Dynamically updates document title, meta description, and html lang attribute
 * whenever the active page or language (EN / TA) changes.
 */
export default function SeoHead({ activePage = 'home' }) {
  const { lang } = useLanguage();

  useEffect(() => {
    const pageMeta = SEO_META[activePage] || SEO_META.home;
    const localized = pageMeta[lang] || pageMeta.en;

    document.title = localized.title;
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', localized.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', localized.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', localized.description);
  }, [activePage, lang]);

  return null;
}
