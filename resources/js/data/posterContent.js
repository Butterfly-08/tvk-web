import tvkLogo from '../../assets/images/tvk-logo.jpg';
import heroLeaderCutout from '../../assets/images/hero-leader-cutout.png';
import welfare1992Img from '../../assets/images/welfare-association-1992.jpg';
import joinMovementImg from '../../assets/images/join-movement-visual.png';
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
  GUIDING_LEADERS,
  POLICY_MANIFESTO,
  DISTRICTS_VISION,
  DISTRICT_ZONES,
} from './editorialArchive';
export { MOVEMENT_WINGS, CONFERENCE_DECLARATIONS } from './citizenCharter';

export const BRAND = {
  shortName: 'TVK',
  fullName: 'Tamilaga Vettri Kazhagam',
  tamilName: 'தமிழக வெற்றிக் கழகம்',
  mottoTamil: 'பிறப்பொக்கும் எல்லா உயிர்க்கும்',
  mottoEnglish: 'Equality for all by birth',
  heroHeadlineTamil1: 'மக்களுக்காக...',
  heroHeadlineTamil2: 'மக்களுடன்...',
  heroHeadlineEn1: 'For the People,',
  heroHeadlineEn2: 'With the People.',
  heroLeadTamil:
    'சாதி, மதம், பாகுபாடு இன்றி தமிழ்நாட்டின் ஒவ்வொரு குடும்பத்திற்கும் சமமான வாய்ப்பு, தரமான கல்வி மற்றும் ஊழலற்ற நிர்வாகத்தைக் கொண்டு சேர்க்கும் மக்கள் இயக்கம்.',
  heroLeadEn:
    'A people-driven political movement in Tamil Nadu built on equality, social justice, strong public education, and honest, accountable governance.',
  logoUrl: tvkLogo,
  heroCutoutUrl: heroLeaderCutout,
  joinMovementUrl: joinMovementImg,
  leaderImageUrl: heroPortrait,
  heroBgImageUrl: heroBgTexture,
  officialFlagUrl: flagShowcaseImg,
  finalPosterImageUrl: finalPosterImg,
  introSplitLeftUrl: heroBgTexture,
  introSplitRightUrl: galleryVisionImg,
};

export const APP_STORE_LINKS = {
  googlePlay: 'https://play.google.com/store/apps/details?id=com.rabbitqr.tvk&hl=en_IN&pli=1',
  appStore: 'https://apps.apple.com/in/app/tvk-poster-app/id6759553392',
};

/* Common navigation menu labels stay in English in both EN and Tamil modes */
export const NAV_LINKS = [
  { id: 'home', label: 'Home', path: '/', href: '/' },
  { id: 'about', label: 'About', path: '/about', href: '/about' },
  { id: 'vision', label: 'Blogs', path: '/blogs', href: '/blogs' },
  { id: 'blog', label: 'News', path: '/news', href: '/news' },
  { id: 'gallery', label: 'Gallery', path: '/gallery', href: '/gallery' },
  { id: 'contact', label: 'Contact', path: '/contact', href: '/contact' },
];

export const INTRODUCTION_CONTENT = {
  eyebrowEn: 'About the Movement',
  eyebrowTa: 'இயக்க அறிமுகம்',
  headingEn: 'A New Chapter in Tamil Nadu Public Life',
  headingTa: 'தமிழ்நாடு அரசியலில் புதிய மாற்றம்',
  descriptionEn:
    'Founded on February 2, 2024, Tamilaga Vettri Kazhagam (TVK) brings together ordinary citizens, students, workers, farmers, and young volunteers who want clean, responsive politics focused on everyday life rather than empty slogans.',
  descriptionTa:
    '2024 பிப்ரவரி 2 அன்று தொடங்கப்பட்ட தமிழக வெற்றிக் கழகம், வெற்று வாக்குறுதிகளைத் தாண்டி சாமானிய மக்களின் அன்றாடத் தேவைகளுக்கும் எதிர்காலத்திற்கும் நேர்மையாகப் பணியாற்ற உருவாக்கப்பட்ட இயக்கம்.',
  secondaryEn:
    'Guided by the Thirukkural principle "All lives are equal by birth", the movement stands firmly for social justice, secular harmony, women’s safety, and balanced growth across all 38 districts.',
  secondaryTa:
    '“பிறப்பொக்கும் எல்லா உயிர்க்கும்” என்ற திருவள்ளுவரின் அறநெறியை அடித்தளமாகக் கொண்டு, சமூக நீதி, மதச்சார்பற்ற ஒற்றுமை, பெண்கள் பாதுகாப்பு மற்றும் 38 மாவட்டங்களிலும் சமச்சீர் வளர்ச்சிக்காகக் கழகம் செயல்படுகிறது.',
  highlightsEn: [
    'Clean, transparent, corruption-free public administration',
    'Free, modern quality education and skill opportunities for every student',
    'Strong protection for farmers, fishermen, weavers, and daily-wage workers',
    'Equal respect and safety for women, children, and senior citizens',
  ],
  highlightsTa: [
    'வெளிப்படையான, ஊழலற்ற, மக்களுக்குப் பதில் சொல்லும் நிர்வாகம்',
    'கிராமம் முதல் நகரம் வரை அனைத்து மாணவர்களுக்கும் தரமான கல்வி மற்றும் வேலைவாய்ப்பு',
    'விவசாயிகள், மீனவர்கள், நெசவாளர்கள் மற்றும் தொழிலாளர்களின் வாழ்வாதாரப் பாதுகாப்பு',
    'பெண்கள், குழந்தைகள் மற்றும் முதியோருக்கான முழுமையான பாதுகாப்பு மற்றும் மரியாதை',
  ],
};

export const WELFARE_ORIGIN = {
  year: '1992',
  imageUrl: welfare1992Img,
  eyebrowEn: 'Where It All Began',
  eyebrowTa: 'இயக்கத்தின் தொடக்கம்',
  headingEn: 'Ilaya Thalapathy Vijay Welfare Association',
  headingTa: 'இளையதளபதி விஜய் நற்பணி மன்றம்',
  storyEn:
    'The journey of our leader was not laid out with flowers. He turned obstacles into stepping stones and marched forward with determination. His life stands as a story of success. Since 1992, his supporters have been defined by their commitment to social service. What began as a gathering of admirers naturally evolved into a fan movement. He then transformed it into a service organization, and ultimately into a people’s movement — a true testament to his leadership. He introduced a flag for the movement and gave it a powerful call: “Work! Rise! You Can!” — a vision that continues to inspire and lead the way.',
  storyTa:
    'நம் தலைவரின் பயணம் மலர்களால் அமைக்கப்பட்டது அல்ல. தடைகளையெல்லாம் படிக்கட்டுகளாக மாற்றி உறுதியுடன் முன்னேறினார். அவரது வாழ்க்கையே வெற்றியின் வரலாறாக நிற்கிறது. 1992-ஆம் ஆண்டு முதல் அவரது ஆதரவாளர்கள் சமூக சேவையில் தங்களை அர்ப்பணித்து அடையாளம் பெற்றனர். ரசிகர்களின் ஒருங்கிணைப்பாகத் தொடங்கியது இயல்பாகவே ஒரு ரசிகர் இயக்கமாக வளர்ந்தது. அதனை நற்பணி இயக்கமாகவும், இறுதியில் மக்கள் இயக்கமாகவும் மாற்றியமைத்தது அவரது தலைமைப் பண்பிற்குச் சான்றாகும். இயக்கத்திற்கான கொடியை அறிமுகப்படுத்தி, “உழைத்திடு! உயர்ந்திடு! உன்னால் முடியும்!” என்ற எழுச்சி மிக்க முழக்கத்தை வழங்கினார் — அந்தத் தொலைநோக்கு இன்றும் நம்மை வழிநடத்துகிறது.',
  mottoEn: '“Work! Rise! You Can!”',
  mottoTa: '“உழைத்திடு! உயர்ந்திடு! உன்னால் முடியும்!”',
  evolutionEn: [
    { year: '1992', label: 'Welfare Association' },
    { year: '2009', label: 'Vijay Makkal Iyakkam' },
    { year: '2024', label: 'Tamilaga Vettri Kazhagam' },
  ],
  evolutionTa: [
    { year: '1992', label: 'விஜய் நற்பணி மன்றம்' },
    { year: '2009', label: 'விஜய் மக்கள் இயக்கம்' },
    { year: '2024', label: 'தமிழக வெற்றிக் கழகம்' },
  ],
};

export const CORE_VALUES = [
  {
    id: 'social-justice',
    title: 'Social Justice & Equality',
    tamilTitle: 'சமூக நீதியும் சமத்துவமும்',
    description:
      'Standing for dignity and equal rights for every citizen regardless of caste, religion, gender, or economic background.',
    tamilDescription:
      'சாதி, மதம், பாலினம், பொருளாதார வேறுபாடு இன்றி ஒவ்வொரு குடிமகனுக்கும் சம உரிமையும் சுயமரியாதையும் கிடைப்பதை உறுதி செய்தல்.',
    imageUrl: galleryVisionImg,
  },
  {
    id: 'education',
    title: 'Quality Public Education',
    tamilTitle: 'அனைவருக்கும் தரமான கல்வி',
    description:
      'Strengthening government schools and colleges, improving libraries, and preparing youth for modern careers without financial burden.',
    tamilDescription:
      'அரசுப் பள்ளிகள் மற்றும் கல்லூரிகளின் தரத்தை உயர்த்தி, ஏழை எளிய மாணவர்களும் உயர்கல்வி மற்றும் நவீன வேலைவாய்ப்பு பெற வழிவகுத்தல்.',
    imageUrl: galleryVictoryImg,
  },
  {
    id: 'public-welfare',
    title: 'Honest Public Service',
    tamilTitle: 'நேர்மையான மக்கள் சேவை',
    description:
      'Accessible primary healthcare, clean drinking water, safe roads, and responsive local offices that serve citizens directly.',
    tamilDescription:
      'தரமான அரசு மருத்துவம், தூய குடிநீர், பாதுகாப்பான சாலைகள் மற்றும் மக்கள் அலைக்கழிக்கப்படாத நேர்மையான அரசுச் சேவைகள்.',
    imageUrl: gallerySpeechImg,
  },
  {
    id: 'livelihoods',
    title: 'Farmers & Youth Growth',
    tamilTitle: 'விவசாயமும் இளைஞர் வளர்ச்சியும்',
    description:
      'Fair prices for farm produce, water-body restoration, and local industries so young people can thrive in their own districts.',
    tamilDescription:
      'விளைபொருட்களுக்கு நியாயமான விலை, நீர்நிலைகள் பாதுகாப்பு மற்றும் சொந்த மாவட்டத்திலேயே இளைஞர்களுக்கு நிலையான வேலைவாய்ப்பு.',
    imageUrl: galleryCadreImg,
  },
];

export const QUOTE_CONTENT = {
  labelEn: 'Core Principle',
  labelTa: 'அடிப்படை அறம்',
  quoteTamil:
    'பிறப்பொக்கும் எல்லா உயிர்க்கும் — ஒற்றுமையும் உழைப்பும் இணையும் போது, தமிழ்நாட்டில் புதிய விடியல் பிறக்கும்.',
  quoteEn:
    'All lives are equal by birth — when unity and honest effort come together, a new dawn rises for Tamil Nadu.',
  attributionTa: 'தமிழக வெற்றிக் கழகம்',
  attributionEn: 'Tamilaga Vettri Kazhagam',
};

export const GALLERY_ITEMS = [
  {
    id: 'gallery-1',
    title: 'Trust of the People',
    tamilTitle: 'மக்களின் நம்பிக்கை',
    category: 'Movement',
    tamilCategory: 'இயக்கம்',
    caption: 'Change will come — together, the people will create history.',
    tamilCaption: 'மாற்றம் வரும்.. மக்கள் வரலாறு படைப்போம்..!',
    featured: true,
    imageUrl: galleryFeaturedImg,
  },
  {
    id: 'gallery-2',
    title: 'Certainty of Victory',
    tamilTitle: 'வெற்றி நிச்சயம்',
    category: 'Campaign',
    tamilCategory: 'பிரச்சாரம்',
    caption: 'Moving forward across Tamil Nadu with the trust and support of the people.',
    tamilCaption: 'தமிழ்நாடு முழுவதும் மக்களின் ஆதரவுடன் முன்னேறும் பயணம்.',
    featured: false,
    imageUrl: galleryVictoryImg,
  },
  {
    id: 'gallery-3',
    title: 'Voice of the People',
    tamilTitle: 'மக்களின் குரல்',
    category: 'Public Meet',
    tamilCategory: 'மக்கள் சந்திப்பு',
    caption: 'A tribute to the strength and hope of everyday citizens.',
    tamilCaption: 'சாமானிய மக்களின் நம்பிக்கையைப் பிரதிபலிக்கும் தருணம்.',
    featured: false,
    imageUrl: heroBgTexture,
  },
  {
    id: 'gallery-4',
    title: 'Youth Energy',
    tamilTitle: 'இளைஞர் சக்தி',
    category: 'Artwork',
    tamilCategory: 'ஓவியம்',
    caption: 'The spirit and determination of a new generation in Tamil Nadu.',
    tamilCaption: 'புதிய தலைமுறையின் எழுச்சியும் உறுதியும்.',
    featured: false,
    imageUrl: galleryVectorImg,
  },
  {
    id: 'gallery-5',
    title: 'State Conference Address',
    tamilTitle: 'மாநாட்டு உரை',
    category: 'Conference',
    tamilCategory: 'மாநாடு',
    caption: 'Addressing lakhs of citizens and cadres at the state conference.',
    tamilCaption: 'லட்சக்கணக்கான தொண்டர்கள் மற்றும் மக்கள் முன்னிலையில் உரை.',
    featured: false,
    imageUrl: gallerySpeechImg,
  },
  {
    id: 'gallery-6',
    title: 'District Cadre & Volunteers',
    tamilTitle: 'கழகத் தொண்டர்கள்',
    category: 'Ground Work',
    tamilCategory: 'களப்பணி',
    caption: 'Dedicated volunteers serving communities across every district.',
    tamilCaption: 'மாவட்டம் தோறும் மக்கள் நலப் பணிகளில் ஈடுபடும் தொண்டர்கள்.',
    featured: false,
    imageUrl: galleryCadreImg,
  },
  {
    id: 'gallery-7',
    title: 'Our Ideological Guides',
    tamilTitle: 'கொள்கை வழிகாட்டிகள்',
    category: 'Ideology',
    tamilCategory: 'கொள்கை',
    caption: 'Guided by Periyar, Kamarajar, Dr. Ambedkar, Velu Nachiyar, and Anjalai Ammal.',
    tamilCaption: 'பெரியார், காமராஜர், அம்பேத்கர், வேலு நாச்சியார், அஞ்சலை அம்மாள் வழிநடத்தலில்.',
    featured: false,
    imageUrl: galleryVisionImg,
  },
  {
    id: 'gallery-8',
    title: 'Flag & Gathering',
    tamilTitle: 'கழகக் கொடி',
    category: 'Party Flag',
    tamilCategory: 'கழகக் கொடி',
    caption: 'The red and yellow banner of Tamilaga Vettri Kazhagam flying high.',
    tamilCaption: 'செந்நிறமும் மஞ்சளும் இணைந்து பறக்கும் தமிழக வெற்றிக் கழகக் கொடி.',
    featured: false,
    imageUrl: flagShowcaseImg,
  },
  {
    id: 'gallery-9',
    title: 'Warm Greetings to Tamil Nadu',
    tamilTitle: 'மக்களுக்கு வணக்கம்',
    category: 'Outreach',
    tamilCategory: 'மக்கள் வணக்கம்',
    caption: 'Gratitude for the love, trust, and warmth of the people of Tamil Nadu.',
    tamilCaption: 'தமிழக மக்களின் அன்பிற்கும் நம்பிக்கைக்கும் நன்றி.',
    featured: false,
    imageUrl: finalPosterImg,
  },
  {
    id: 'gallery-10',
    title: 'Towards Clean Governance',
    tamilTitle: 'தூய்மையான மக்கள் ஆட்சி',
    category: 'Vision',
    tamilCategory: 'இலக்கு',
    caption: 'A journey dedicated to Tamil Nadu’s progress and public welfare.',
    tamilCaption: 'தமிழ்நாட்டின் வளர்ச்சியையும் மக்களின் நலனையும் நோக்கிய பயணம்.',
    featured: false,
    imageUrl: heroPortrait,
  },
];

export const FINAL_POSTER_CONTENT = {
  taglineEn: 'For the People, With the People',
  taglineTa: 'மக்களுக்காக... மக்களுடன்...',
  headingEn: 'Together for a Better Tamil Nadu',
  headingTa: 'ஒன்றாக இணைவோம், புதிய தமிழ்நாட்டை உருவாக்குவோம்',
  closingEn:
    'Join hands with Tamilaga Vettri Kazhagam in building an equal, educated, and prosperous Tamil Nadu for the next generation.',
  closingTa:
    'சமத்துவம், தரமான கல்வி மற்றும் ஊழலற்ற மக்கள் ஆட்சியை நோக்கிய பயணத்தில் தமிழக வெற்றிக் கழகத்துடன் இணையுங்கள்.',
  ctaEn: 'Back to Top',
  ctaTa: 'மேலே செல்ல',
};

export const FOOTER_CONTENT = {
  copyrightEn: '© 2026 Tamilaga Vettri Kazhagam (TVK). All rights reserved.',
  copyrightTa: '© 2026 தமிழக வெற்றிக் கழகம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  socials: [
    { label: 'X (Twitter)', tamilLabel: 'எக்ஸ் (Twitter)', href: '#contact', icon: 'Share2' },
    { label: 'Instagram', tamilLabel: 'இன்ஸ்டாகிராம்', href: '#contact', icon: 'Camera' },
    { label: 'YouTube', tamilLabel: 'யூடியூப்', href: '#contact', icon: 'Play' },
    { label: 'Website', tamilLabel: 'இணையதளம்', href: '#contact', icon: 'Globe' },
  ],
};
