/**
 * Editable content & asset configuration for the TVK Cinematic Digital Poster.
 * Uses user-supplied images from src/assets/images/ and re-exports the editorial archive.
 */

import heroPortrait from '../../assets/images/2680f87c4b8cecdbd03d90f7e8fd6910.jpg';
import heroBgTexture from '../../assets/images/8f3296db8a4ec4f6d623efc1007d98ef.jpg';
import flagShowcaseImg from '../../assets/images/ac217745d7fd15a2f1a6c4f9d4bc2611.jpg';
import finalPosterImg from '../../assets/images/d4b6d6d9487a07974fe1ae76c7095ace.jpg';

import galleryFeaturedImg from '../../assets/images/ec34b506f9a2f70a080053cfc879574a.jpg';
import galleryVictoryImg from '../../assets/images/83580dfd07349f0ab6833b9d679bfe84.jpg';
import galleryVectorImg from '../../assets/images/80e09462610308023a441deb6d266d21.jpg';
import galleryCadreImg from '../../assets/images/94aa6765991d9252f84b9940e94b7a97.jpg';
import gallerySpeechImg from '../../assets/images/b0b51eb12242cd4bbc7183b7a7ce943a.jpg';
import galleryVisionImg from '../../assets/images/e3efacfdbda2cdf784ae36ce2f271f55.jpg';

export {
  BLOG_POSTS,
  HERITAGE_PILLARS,
  JOURNEY_MILESTONES,
  POSTER_FAQ,
} from './editorialArchive';

export const BRAND = {
  shortName: 'TVK',
  fullName: 'TAMILAGA VETTRI KAZHAGAM',
  tamilName: 'தமிழக வெற்றிக் கழகம்',
  subtitle: 'WHITE • RED • GOLD EDITION',
  heroHeadlineLine1: 'மக்களுக்காக...',
  heroHeadlineLine2: 'மக்களுடன்...',
  heroTagline: 'ஒரு புதிய பயணத்தின் தொடக்கம்',
  heroCta: 'EXPLORE MORE',
  leaderImageUrl: heroPortrait,
  heroBgImageUrl: heroBgTexture,
  officialFlagUrl: flagShowcaseImg,
  finalPosterImageUrl: finalPosterImg,
  introSplitLeftUrl: heroBgTexture,
  introSplitRightUrl: galleryVisionImg,
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#introduction' },
  { id: 'vision', label: 'Vision', href: '#values' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const INTRODUCTION_CONTENT = {
  eyebrow: 'ORGANIZATION OVERVIEW',
  heading: 'TAMILAGA VETTRI KAZHAGAM',
  tamilSubheading: 'தமிழக வெற்றிக் கழகம்',
  description:
    'Tamilaga Vettri Kazhagam (TVK) is a political organization in Tamil Nadu founded with a focus on public welfare, civic responsibility, inclusive growth, and transparent public service.',
  secondaryNote:
    'Built around the ideals of unity, dignity, and collective progress for the people of Tamil Nadu.',
  highlights: [
    'People-centered public welfare & civic dignity',
    'Equal access to quality education & youth opportunity',
    'Balanced development across urban and rural Tamil Nadu',
  ],
};

export const CORE_VALUES = [
  {
    id: 'social-responsibility',
    title: 'Social Responsibility',
    tamilTitle: 'சமூகப் பொறுப்பு',
    description:
      'Encouraging civic awareness, community participation, and mutual respect across every neighbourhood.',
    accent: '01',
    iconName: 'Users',
    imageUrl: galleryCadreImg,
    imagePosition: 'object-top',
  },
  {
    id: 'education',
    title: 'Education',
    tamilTitle: 'கல்வி மேம்பாடு',
    description:
      'Recognizing accessible, quality learning as the cornerstone for empowering future generations.',
    accent: '02',
    iconName: 'BookOpen',
    imageUrl: galleryVictoryImg,
    imagePosition: 'object-top',
  },
  {
    id: 'public-welfare',
    title: 'Public Welfare',
    tamilTitle: 'மக்கள் நலன்',
    description:
      'Placing everyday community well-being, dignity, and essential public support at the forefront.',
    accent: '03',
    iconName: 'HeartHandshake',
    imageUrl: gallerySpeechImg,
    imagePosition: 'object-top',
  },
  {
    id: 'development',
    title: 'Development',
    tamilTitle: 'வளர்ச்சிப் பாதை',
    description:
      'Supporting sustainable regional progress, youth opportunity, and balanced civic infrastructure.',
    accent: '04',
    iconName: 'Compass',
    imageUrl: galleryFeaturedImg,
    imagePosition: 'object-top',
  },
];

export const QUOTE_CONTENT = {
  eyebrow: 'CINEMATIC STATEMENT',
  quoteBeforeHighlight: 'ஒற்றுமையும் உழைப்பும் இணையும் போது,',
  quoteHighlight: 'புதிய விடியல்',
  quoteAfterHighlight: 'பிறக்கிறது.',
  attribution: 'TAMILAGA VETTRI KAZHAGAM — DIGITAL POSTER EDITION',
};

export const GALLERY_ITEMS = [
  {
    id: 'gallery-1',
    title: 'Makkalin Nambikkai',
    category: 'Featured Poster',
    caption: 'மாற்றம் வரும்.. மக்கள் வரலாறு படைப்போம்..!',
    featured: true,
    imageUrl: galleryFeaturedImg,
    imagePosition: 'object-top',
    aspect: 'tall',
  },
  {
    id: 'gallery-2',
    title: 'Vetri Nichayam',
    category: 'Campaign Poster',
    caption: 'வெற்றி நிச்சயம் — Red, Gold & White editorial composition.',
    featured: false,
    imageUrl: galleryVictoryImg,
    imagePosition: 'object-top',
    aspect: 'square',
  },
  {
    id: 'gallery-3',
    title: 'White & Crimson Movement',
    category: 'Mass Appeal',
    caption: 'Bold crimson brush-stroke tribute on luminous white.',
    featured: false,
    imageUrl: heroBgTexture,
    imagePosition: 'object-top',
    aspect: 'square',
  },
  {
    id: 'gallery-4',
    title: 'Red & Gold Vector Art',
    category: 'Digital Illustration',
    caption: 'High-contrast stylized portrait in TVK red and gold.',
    featured: false,
    imageUrl: galleryVectorImg,
    imagePosition: 'object-top',
    aspect: 'wide',
  },
  {
    id: 'gallery-5',
    title: 'Public Address',
    category: 'Stage Visual',
    caption: 'Addressing the people under the red and gold banner.',
    featured: false,
    imageUrl: gallerySpeechImg,
    imagePosition: 'object-top',
    aspect: 'square',
  },
  {
    id: 'gallery-6',
    title: 'Leadership & Cadre',
    category: 'Organization Visual',
    caption: 'Dedicated cadre representation in white, red, and gold.',
    featured: false,
    imageUrl: galleryCadreImg,
    imagePosition: 'object-top',
    aspect: 'square',
  },
  {
    id: 'gallery-7',
    title: 'Guiding Ideals',
    category: 'Heritage & Vision',
    caption: 'Honouring Tamil Nadu social reformers and public service.',
    featured: false,
    imageUrl: galleryVisionImg,
    imagePosition: 'object-top',
    aspect: 'wide',
  },
  {
    id: 'gallery-8',
    title: 'Flag & Crowd Horizon',
    category: 'Flag Showcase',
    caption: 'Waving crimson-and-gold banner across the gathering.',
    featured: false,
    imageUrl: flagShowcaseImg,
    imagePosition: 'object-center',
    aspect: 'square',
  },
  {
    id: 'gallery-9',
    title: 'People’s Greeting',
    category: 'Poster Finale',
    caption: 'Humility and unity in front of the TVK emblem.',
    featured: false,
    imageUrl: finalPosterImg,
    imagePosition: 'object-top',
    aspect: 'square',
  },
  {
    id: 'gallery-10',
    title: 'Secretariat Sunrise',
    category: 'Hero Edition',
    caption: 'Golden sky and crimson determination across Tamil Nadu.',
    featured: false,
    imageUrl: heroPortrait,
    imagePosition: 'object-top',
    aspect: 'wide',
  },
];

export const FINAL_POSTER_CONTENT = {
  heading: 'TAMILAGA VETTRI KAZHAGAM',
  tamilLine: 'மக்களுக்காக... மக்களுடன்...',
  closingMessage:
    'Crafted in White, Crimson Red, and Royal Gold — celebrating unity, dignity, and a bright vision for Tamil Nadu.',
  ctaLabel: 'BACK TO TOP',
};

export const FOOTER_CONTENT = {
  copyright: '© 2026 Tamilaga Vettri Kazhagam Digital Poster. All rights reserved.',
  socials: [
    { label: 'X (Twitter)', href: '#footer', icon: 'Share2' },
    { label: 'Instagram', href: '#footer', icon: 'Camera' },
    { label: 'YouTube', href: '#footer', icon: 'Play' },
    { label: 'Facebook', href: '#footer', icon: 'Globe' },
  ],
};
