import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const PAGE_META = {
  home: {
    enTitle: 'TVK Community & Poster Hub | Equality, Education & Public Welfare',
    taTitle: 'தமிழக வெற்றிக் கழகம் (TVK) சமூகத் தளம் | பிறப்பொக்கும் எல்லா உயிர்க்கும்',
    enDesc:
      'Independent TVK community showcase and poster hub powered by RabbitQR — sharing bilingual posters, public-welfare ideas, and Tamil Nadu development stories.',
    taDesc:
      'RabbitQR வழங்கும் சுயாதீன சமூக மற்றும் போஸ்டர் தளம் — பிறப்பொக்கும் எல்லா உயிர்க்கும் என்ற அடிப்படையில் கல்வி, சமத்துவம் மற்றும் மக்கள் நலப் பதிவுகள்.',
  },
  about: {
    enTitle: 'About | TVK Community & Poster Hub',
    taTitle: 'அறிமுகம் | தமிழக வெற்றிக் கழகம் சமூகத் தளம்',
    enDesc:
      'Explore the community journey, cultural symbolism of the red-and-yellow banner, and the Tamil Nadu social reformers who inspire public service.',
    taDesc:
      'சமூக சேவைப் பயணம், வாகை மலர் கொடியின் பண்பாட்டுப் பொருள் மற்றும் தமிழ்நாட்டின் சமூக சீர்திருத்த வழிகாட்டிகள்.',
  },
  vision: {
    enTitle: 'Blogs & Vision | TVK Community & Poster Hub',
    taTitle: 'கட்டுரைகள் & தொலைநோக்கு | தமிழக வெற்றிக் கழகம் சமூகத் தளம்',
    enDesc:
      'Original bilingual essays, civic development notes, guiding reformers, and 38-district progress ideas across Tamil Nadu.',
    taDesc:
      'தமிழ்நாட்டின் 38 மாவட்ட வளர்ச்சி, கல்வி, சுகாதாரம் மற்றும் சமூக நலன் குறித்த விரிவான இருமொழி கட்டுரைகள்.',
  },
  blog: {
    enTitle: 'News & Articles | TVK Community & Poster Hub',
    taTitle: 'செய்திகள் & கட்டுரைகள் | தமிழக வெற்றிக் கழகம் சமூகத் தளம்',
    enDesc:
      'Community updates, articles, and public-welfare stories from across Tamil Nadu.',
    taDesc:
      'தமிழ்நாடு முழுவதும் உள்ள கல்வி, சமூக நலன் மற்றும் மக்கள் முன்னேற்றக் கட்டுரைகள்.',
  },
  gallery: {
    enTitle: 'Photo & Poster Gallery | TVK Community & Poster Hub',
    taTitle: 'புகைப்பட & போஸ்டர் தொகுப்பு | தமிழக வெற்றிக் கழகம் சமூகத் தளம்',
    enDesc:
      'Creative posters, community moments, and celebration visuals available to view and download via the TVK Poster App.',
    taDesc:
      'சமூக நிகழ்வுப் படங்கள் மற்றும் கிரியேட்டிவ் போஸ்டர்களைக் காணவும் பதிவிறக்கவும் தொகுப்பு.',
  },
  contact: {
    enTitle: 'Contact RabbitQR | TVK Community & Poster Hub',
    taTitle: 'தொடர்பு கொள்ள | RabbitQR போஸ்டர் தளம்',
    enDesc:
      'Reach the RabbitQR team in Coimbatore for TVK Poster App support, creative poster requests, and general inquiries.',
    taDesc:
      'TVK Poster App உதவி மற்றும் பொதுத் தொடர்புகளுக்கு கோயம்புத்தூர் RabbitQR குழுவைத் தொடர்பு கொள்ளுங்கள்.',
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
