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

import tvkFlagHoistingImg from '../../assets/images/tvk-flag-hoisting.webp';
import tvkVikravandiImg from '../../assets/images/tvk-vikravandi-conference.jpg';
import tvkPodiumAddressImg from '../../assets/images/tvk-podium-address.jpg';
import tvkEducationAwardsImg from '../../assets/images/tvk-education-awards.jpg';
import tvkStudentHonorsImg from '../../assets/images/tvk-student-honors.jpg';
import tvkFamilyMomentImg from '../../assets/images/tvk-family-moment.jpg';
import tvkParandurVisitImg from '../../assets/images/tvk-parandur-visit.webp';
import tvkPublicRallyImg from '../../assets/images/tvk-public-rally.jpg';
import tvkIdeologyLeadersImg from '../../assets/images/tvk-ideology-leaders.webp';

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
    'தமிழ்நாட்டின் ஒவ்வொரு குடும்பத்திற்கும் சமமான வாய்ப்பு, தரமான கல்வி மற்றும் வெளிப்படையான மக்கள் நலச் சேவைகளை முன்னெடுக்கும் மக்கள் இயக்கம்.',
  heroLeadEn:
    'A people-centred movement in Tamil Nadu focused on equal opportunity, strong public education, and transparent, accountable public service.',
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
    'Founded on February 2, 2024, Tamilaga Vettri Kazhagam (TVK) brings together ordinary citizens, students, workers, farmers, and young volunteers focused on constructive, people-first progress across everyday life.',
  descriptionTa:
    '2024 பிப்ரவரி 2 அன்று தொடங்கப்பட்ட தமிழக வெற்றிக் கழகம், சாமானிய மக்கள், மாணவர்கள், விவசாயிகள் மற்றும் இளைஞர்களின் அன்றாட முன்னேற்றத்திற்கும் எதிர்காலத்திற்கும் ஆக்கப்பூர்வமாகப் பணியாற்றும் மக்கள் இயக்கம்.',
  secondaryEn:
    'Guided by the Thirukkural principle "All lives are equal by birth", the movement stands for social harmony, equal dignity, women’s safety, and balanced growth across all 38 districts.',
  secondaryTa:
    '“பிறப்பொக்கும் எல்லா உயிர்க்கும்” என்ற திருவள்ளுவரின் அறநெறியை அடித்தளமாகக் கொண்டு, சமூக நல்லிணக்கம், சமத்துவம், பெண்கள் பாதுகாப்பு மற்றும் 38 மாவட்டங்களிலும் சமச்சீர் வளர்ச்சிக்காகச் செயல்படுகிறது.',
  highlightsEn: [
    'Transparent, digital, and citizen-friendly public administration',
    'Modern quality education and skill opportunities for every student',
    'Strong support for farmers, coastal communities, weavers, and working families',
    'Equal respect, accessibility, and safety for women, children, and senior citizens',
  ],
  highlightsTa: [
    'வெளிப்படையான, டிஜிட்டல் மற்றும் மக்களுக்குப் பதில் சொல்லும் நிர்வாகம்',
    'கிராமம் முதல் நகரம் வரை அனைத்து மாணவர்களுக்கும் தரமான கல்வி மற்றும் வேலைவாய்ப்பு',
    'விவசாயிகள், கடலோர மக்கள், நெசவாளர்கள் மற்றும் உழைக்கும் குடும்பங்களின் வாழ்வாதார ஆதரவு',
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
    'Decades before entering public life, a deep bond of community service took root in 1992 through local welfare associations started by dedicated well-wishers across Tamil Nadu. Over the years, these neighbourhood groups steadily expanded their work — organizing educational support, blood donation camps, and relief outreach. In 2009, those volunteer efforts came together under Vijay Makkal Iyakkam with an uplifting message of self-reliance and perseverance: “Work! Rise! You Can!” — laying the civic foundation that grew into Tamilaga Vettri Kazhagam in 2024.',
  storyTa:
    'பொது வாழ்வில் அடியெடுத்து வைப்பதற்கு பல ஆண்டுகளுக்கு முன்பே, 1992-ஆம் ஆண்டில் தமிழ்நாடு முழுவதும் உள்ள தன்னார்வலர்கள் தொடங்கிய நற்பணி மன்றங்கள் மூலம் சமூக சேவைப் பயணம் வேரூன்றியது. கல்வி உதவி, இரத்த தான முகாம்கள் மற்றும் நிவாரணப் பணிகள் என ஆண்டுகள் தோறும் விரிவடைந்த இந்த முயற்சிகள், 2009-இல் விஜய் மக்கள் இயக்கமாக ஒருங்கிணைந்து “உழைத்திடு! உயர்ந்திடு! உன்னால் முடியும்!” என்ற தன்னம்பிக்கை முழக்கத்துடன் வளர்ந்து, 2024-இல் தமிழக வெற்றிக் கழகமாகப் பரிணமித்தன.',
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
    title: 'Social Harmony & Equality',
    tamilTitle: 'சமூக நல்லிணக்கமும் சமத்துவமும்',
    description:
      'Upholding dignity, mutual respect, and equal opportunity for every family across all regions and backgrounds.',
    tamilDescription:
      'எந்த வேறுபாடும் இன்றி ஒவ்வொரு குடிமகனுக்கும் சுயமரியாதை, பரஸ்பர மரியாதை மற்றும் சம வாய்ப்பு கிடைப்பதை ஊக்குவித்தல்.',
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
  {
    id: 'gallery-11',
    title: 'Flag Unveil Celebration',
    tamilTitle: 'கழகக் கொடியேற்று விழா',
    category: 'Party Flag',
    tamilCategory: 'கழகக் கொடி',
    caption: 'Unveiling and hoisting the red-and-yellow TVK banner on August 22, 2024.',
    tamilCaption: '2024 ஆகஸ்ட் 22 அன்று நடைபெற்ற செம்மஞ்சள் கழகக் கொடியேற்று விழாத் தருணம்.',
    featured: false,
    imageUrl: tvkFlagHoistingImg,
  },
  {
    id: 'gallery-12',
    title: 'Vikravandi First State Conference',
    tamilTitle: 'விக்ரவாண்டி முதல் மாநில மாநாடு',
    category: 'Conference',
    tamilCategory: 'மாநாடு',
    caption: 'Aerial view of lakhs of citizens and cadres gathering at the historic Vikravandi state conference.',
    tamilCaption: 'லட்சக்கணக்கான மக்கள் மற்றும் தொண்டர்கள் திரண்ட வரலாற்றுச் சிறப்புமிக்க விக்ரவாண்டி மாநாடு.',
    featured: false,
    imageUrl: tvkVikravandiImg,
  },
  {
    id: 'gallery-13',
    title: 'Addressing the Next Generation',
    tamilTitle: 'இளைஞர்களுக்கு ஊக்க உரை',
    category: 'Public Meet',
    tamilCategory: 'மக்கள் சந்திப்பு',
    caption: 'Speaking from the TVK stage under the banner of equality and our five ideological guides.',
    tamilCaption: 'பிறப்பொக்கும் எல்லா உயிர்க்கும் என்ற அறநெறியுடன் கழக மேடையில் எழுச்சி உரை.',
    featured: false,
    imageUrl: tvkPodiumAddressImg,
  },
  {
    id: 'gallery-14',
    title: 'TVK Education Awards Ceremony',
    tamilTitle: 'கல்வி விருது விழா வரவேற்பு',
    category: 'Outreach',
    tamilCategory: 'கல்வி விழா',
    caption: 'Warmly greeting students, parents, and volunteers at the annual TVK Education Awards.',
    tamilCaption: 'ஆண்டு கல்வி விருது விழாவில் மாணவர்கள், பெற்றோர்கள் மற்றும் தொண்டர்களுக்கு வணக்கம்.',
    featured: false,
    imageUrl: tvkEducationAwardsImg,
  },
  {
    id: 'gallery-15',
    title: 'Honoring Top-Scoring Students',
    tamilTitle: 'சிறந்த மாணவர்களுக்கு கல்வி விருது',
    category: 'Outreach',
    tamilCategory: 'கல்வி விருது',
    caption: 'Celebrating 10th and 12th board exam achievers and their proud families across Tamil Nadu.',
    tamilCaption: '10 மற்றும் 12-ஆம் வகுப்பு பொதுத் தேர்வில் சாதனை படைத்த மாணவர்கள் மற்றும் பெற்றோர்களைக் கௌரவித்தல்.',
    featured: false,
    imageUrl: tvkStudentHonorsImg,
  },
  {
    id: 'gallery-16',
    title: 'With Children & Families',
    tamilTitle: 'குழந்தைகள் மற்றும் குடும்பங்களுடன்',
    category: 'Public Meet',
    tamilCategory: 'மக்கள் சந்திப்பு',
    caption: 'Sharing heartfelt moments with children, parents, and citizens from every walk of life.',
    tamilCaption: 'குழந்தைகள், பெற்றோர்கள் மற்றும் பொதுமக்களுடன் அன்பும் நெருக்கமும் நிறைந்த தருணம்.',
    featured: false,
    imageUrl: tvkFamilyMomentImg,
  },
  {
    id: 'gallery-17',
    title: 'Community Outreach & Flag Greeting',
    tamilTitle: 'மக்கள் சந்திப்பு மற்றும் கொடி வணக்கம்',
    category: 'Campaign',
    tamilCategory: 'களப்பணி',
    caption: 'Greeting local residents and well-wishers warmly while holding the red-and-yellow banner.',
    tamilCaption: 'உள்ளூர் மக்கள் மற்றும் ஆதரவாளர்களைக் கழகக் கொடியுடன் அன்போடு சந்தித்த தருணம்.',
    featured: false,
    imageUrl: tvkParandurVisitImg,
  },
  {
    id: 'gallery-18',
    title: 'Statewide Public Outreach',
    tamilTitle: 'தமிழகம் முழுவதும் மக்கள் சந்திப்பு',
    category: 'Campaign',
    tamilCategory: 'பிரச்சாரம்',
    caption: 'Greeting crowds wearing the red-and-yellow TVK shawl during district public outreach.',
    tamilCaption: 'கழகச் செம்மஞ்சள் துண்டு அணிந்து மாவட்ட மக்கள் சந்திப்பில் பொதுமக்களுக்கு வணக்கம்.',
    featured: false,
    imageUrl: tvkPublicRallyImg,
  },
  {
    id: 'gallery-19',
    title: 'Five Ideological Guides of TVK',
    tamilTitle: 'கழகத்தின் ஐந்து கொள்கைத் தலைவர்கள்',
    category: 'Ideology',
    tamilCategory: 'கொள்கை',
    caption: 'Velu Nachiyar, Kamarajar, Periyar, Dr. B.R. Ambedkar, and Anjalai Ammal — the moral compass of TVK.',
    tamilCaption: 'வேலு நாச்சியார், காமராஜர், பெரியார், டாக்டர் அம்பேத்கர் மற்றும் அஞ்சலை அம்மாள் — கழகத்தின் வழிகாட்டிகள்.',
    featured: false,
    imageUrl: tvkIdeologyLeadersImg,
  },
];

export const FINAL_POSTER_CONTENT = {
  taglineEn: 'For the People, With the People',
  taglineTa: 'மக்களுக்காக... மக்களுடன்...',
  headingEn: 'Together for a Better Tamil Nadu',
  headingTa: 'ஒன்றாக இணைவோம், புதிய தமிழ்நாட்டை உருவாக்குவோம்',
  closingEn:
    'Explore creative posters and community stories celebrating equality, quality education, and shared progress across Tamil Nadu.',
  closingTa:
    'சமத்துவம், தரமான கல்வி மற்றும் மக்கள் முன்னேற்றத்தைப் போற்றும் போஸ்டர்கள் மற்றும் சமூகப் பதிவுகளைப் பகிர்ந்து கொள்ளுங்கள்.',
  ctaEn: 'Back to Top',
  ctaTa: 'மேலே செல்ல',
};

export const FOOTER_CONTENT = {
  copyrightEn:
    '© 2026 RabbitQR · Independent TVK Community & Poster Hub (Not an official party website).',
  copyrightTa:
    '© 2026 RabbitQR · சுயாதீன TVK சமூக & போஸ்டர் தளம் (அதிகாரப்பூர்வ கட்சித் தளம் அல்ல).',
  socials: [
    { label: 'X (Twitter)', tamilLabel: 'எக்ஸ் (Twitter)', href: '#contact', icon: 'Share2' },
    { label: 'Instagram', tamilLabel: 'இன்ஸ்டாகிராம்', href: '#contact', icon: 'Camera' },
    { label: 'YouTube', tamilLabel: 'யூடியூப்', href: '#contact', icon: 'Play' },
    { label: 'Website', tamilLabel: 'இணையதளம்', href: '#contact', icon: 'Globe' },
  ],
};
