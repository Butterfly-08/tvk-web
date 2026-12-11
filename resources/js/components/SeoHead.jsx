import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const PAGE_META = {
  home: {
    enTitle: 'Tamilaga Vettri Kazhagam (TVK) | Equality for All by Birth',
    taTitle: 'தமிழக வெற்றிக் கழகம் (TVK) | பிறப்பொக்கும் எல்லா உயிர்க்கும்',
    enDesc:
      'Tamilaga Vettri Kazhagam (TVK) — Standing with the people of Tamil Nadu for social justice, quality education, and clean governance.',
    taDesc:
      'தமிழக வெற்றிக் கழகம் (TVK) — பிறப்பொக்கும் எல்லா உயிர்க்கும் என்ற அடிப்படையில் சமூக நீதி, கல்வி மற்றும் மக்கள் நலனுக்கான இயக்கம்.',
  },
  about: {
    enTitle: 'About TVK | Tamilaga Vettri Kazhagam',
    taTitle: 'கழகம் பற்றி | தமிழக வெற்றிக் கழகம்',
    enDesc:
      'Learn about the founding of Tamilaga Vettri Kazhagam, the meaning of the TVK flag, and the social reformers who guide our movement.',
    taDesc:
      'தமிழக வெற்றிக் கழகத்தின் தொடக்கம், வாகை மலர் கழகக் கொடியின் பொருள் மற்றும் நம் கொள்கை வழிகாட்டிகள்.',
  },
  vision: {
    enTitle: 'Blogs | Tamilaga Vettri Kazhagam (TVK)',
    taTitle: 'கட்டுரைகள் & கொள்கைகள் | தமிழக வெற்றிக் கழகம்',
    enDesc:
      'In-depth blogs, manifesto chapters, guiding leaders, and 38-district vision from Tamilaga Vettri Kazhagam (TVK).',
    taDesc:
      'தமிழக வெற்றிக் கழகத்தின் விரிவான கட்டுரைகள், கொள்கை அறிக்கை, வழிகாட்டிகள் மற்றும் 38 மாவட்ட வளர்ச்சித் திட்டம்.',
  },
  blog: {
    enTitle: 'News & Articles | Tamilaga Vettri Kazhagam (TVK)',
    taTitle: 'செய்திகள் & கட்டுரைகள் | தமிழக வெற்றிக் கழகம்',
    enDesc:
      'Updates, articles, and public welfare notes from Tamilaga Vettri Kazhagam across Tamil Nadu.',
    taDesc:
      'தமிழக வெற்றிக் கழகத்தின் அறிவிப்புகள், கட்டுரைகள் மற்றும் மக்கள் நலப் பணிகள்.',
  },
  gallery: {
    enTitle: 'Photo Gallery | Tamilaga Vettri Kazhagam (TVK)',
    taTitle: 'புகைப்படத் தொகுப்பு | தமிழக வெற்றிக் கழகம்',
    enDesc:
      'Campaign posters, conference visuals, and movement photographs of Tamilaga Vettri Kazhagam.',
    taDesc:
      'தமிழக வெற்றிக் கழகத்தின் மாநாட்டுப் படங்கள், போஸ்டர்கள் மற்றும் மக்கள் சந்திப்புத் தொகுப்பு.',
  },
  contact: {
    enTitle: 'Contact | Tamilaga Vettri Kazhagam (TVK)',
    taTitle: 'தொடர்பு கொள்ள | தமிழக வெற்றிக் கழகம்',
    enDesc:
      'Connect with Tamilaga Vettri Kazhagam offices, district outreach coordinators, and official communication channels.',
    taDesc:
      'தமிழக வெற்றிக் கழக தலைமை அலுவலகம் மற்றும் அதிகாரப்பூர்வ தொடர்பு விவரங்கள்.',
  },
};

export default function SeoHead({ activePage = 'home' }) {
  const { isTamil } = useLanguage();

  useEffect(() => {
    const meta = PAGE_META[activePage] || PAGE_META.home;
    document.title = isTamil ? meta.taTitle : meta.enTitle;
    document.documentElement.lang = isTamil ? 'ta' : 'en';

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', isTamil ? meta.taDesc : meta.enDesc);
    }
  }, [activePage, isTamil]);

  return null;
}
