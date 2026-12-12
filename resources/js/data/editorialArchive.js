import heroPortrait from '../../assets/images/2680f87c4b8cecdbd03d90f7e8fd6910.jpg';
import heroBgTexture from '../../assets/images/8f3296db8a4ec4f6d623efc1007d98ef.jpg';
import flagShowcaseImg from '../../assets/images/ac217745d7fd15a2f1a6c4f9d4bc2611.jpg';
import finalPosterImg from '../../assets/images/d4b6d6d9487a07974fe1ae76c7095ace.jpg';
import galleryFeaturedImg from '../../assets/images/ec34b506f9a2f70a080053cfc879574a.jpg';
import galleryVictoryImg from '../../assets/images/83580dfd07349f0ab6833b9d679bfe84.jpg';
import galleryCadreImg from '../../assets/images/94aa6765991d9252f84b9940e94b7a97.jpg';
import gallerySpeechImg from '../../assets/images/b0b51eb12242cd4bbc7183b7a7ce943a.jpg';
import galleryVisionImg from '../../assets/images/e3efacfdbda2cdf784ae36ce2f271f55.jpg';
import tvkFlagHoistingImg from '../../assets/images/tvk-flag-hoisting.webp';
import tvkVikravandiImg from '../../assets/images/tvk-vikravandi-conference.jpg';
import tvkStudentHonorsImg from '../../assets/images/tvk-student-honors.jpg';
import tvkPublicRallyImg from '../../assets/images/tvk-public-rally.jpg';
import tvkIdeologyLeadersImg from '../../assets/images/tvk-ideology-leaders.webp';
import { EXTENDED_BLOG_POSTS } from './movementArticles';

export { GUIDING_LEADERS, POLICY_MANIFESTO } from './manifestoChapters';
export { DISTRICTS_VISION, DISTRICT_ZONES } from './districtsVision';

/**
 * Full bilingual (pure English + pure Tamil) articles (18 total), pillars, milestones, and 16 citizen FAQs for TVK.
 */

const CORE_BLOG_POSTS = [
  {
    id: 'equality-by-birth',
    title: 'Equality by Birth: Why Social Justice Is Our Foundation',
    tamilTitle: 'பிறப்பொக்கும் எல்லா உயிர்க்கும் — சமத்துவமே நம் அடித்தளம்',
    category: 'Ideology',
    tamilCategory: 'கொள்கை',
    date: 'Nov 2026',
    tamilDate: 'நவம்பர் 2026',
    readTime: '4 min read',
    tamilReadTime: '4 நிமிட வாசிப்பு',
    featured: true,
    imageUrl: galleryFeaturedImg,
    pullQuote:
      'Humanity, mutual respect, and equal opportunity are the strongest guides for Tamil Nadu’s future.',
    tamilPullQuote:
      'மனிதநேயமும், பரஸ்பர மரியாதையும், சம வாய்ப்புமே தமிழ்நாட்டின் எதிர்காலத்தை வழிநடத்தும் வலிமை.',
    takeaways: [
      'Equal opportunity in education, jobs, and public life for every community.',
      'Constructive, respectful civic unity that brings neighbourhoods together.',
      'Progress measured by how well it lifts ordinary working families.',
    ],
    tamilTakeaways: [
      'கல்வி, வேலைவாய்ப்பு மற்றும் பொது வாழ்வில் அனைத்து மக்களுக்கும் சம வாய்ப்பு.',
      'மக்களை ஒன்றிணைக்கும் ஆக்கப்பூர்வமான, நாகரிகமான சமூக ஒற்றுமை.',
      'சாமானிய உழைக்கும் குடும்பங்களின் முன்னேற்றமே உண்மையான வளர்ச்சியின் அளவுகோல்.',
    ],
    excerpt:
      'Drawing directly from Thiruvalluvar and Tamil Nadu’s reform legacy, TVK places human dignity and social justice at the centre of every policy.',
    tamilExcerpt:
      'திருவள்ளுவரின் அறநெறியையும் தமிழ்நாட்டின் சமூக நீதி மரபையும் அடித்தளமாகக் கொண்டு, அனைத்து மக்களுக்கும் சம உரிமை வழங்குவதே கழகத்தின் முதன்மை நோக்கம்.',
    content: [
      'When Tamilaga Vettri Kazhagam adopted "All lives are equal by birth" as its guiding motto, it was not chosen as a decorative slogan. It is a clear political commitment that every person born in Tamil Nadu deserves equal dignity, safety, and opportunity.',
      'For generations, ordinary families in villages and towns have worked hard to educate their children and build stable lives. Yet access to good schools, clean hospitals, and fair employment still depends far too much on background and connections.',
      'TVK believes public office exists solely to bridge that gap — by making government institutions strong, accountable, and genuinely accessible to the last person in line.',
      'Real unity comes from fairness. When every district, every neighbourhood, and every community sees honest representation, Tamil Nadu grows stronger together.',
    ],
    tamilContent: [
      'தமிழக வெற்றிக் கழகம் “பிறப்பொக்கும் எல்லா உயிர்க்கும்” என்பதைத் தன் அடிப்படை முழக்கமாக ஏற்றது வெறும் அலங்காரத்திற்காக அல்ல. தமிழ்நாட்டில் பிறந்த ஒவ்வொரு மனிதருக்கும் சமமான மரியாதை, பாதுகாப்பு மற்றும் வாய்ப்பு கிடைக்க வேண்டும் என்ற உறுதியான அரசியல் நிலைப்பாடு அது.',
      'தலைமுறை தலைமுறையாக கிராமங்களிலும் நகரங்களிலும் உள்ள சாமானிய குடும்பங்கள் தங்கள் குழந்தைகளைப் படிக்க வைத்து முன்னேற்ற கடுமையாக உழைத்து வருகின்றன. ஆனாலும் தரமான பள்ளிகள், மருத்துவமனைகள் மற்றும் நியாயமான வேலைவாய்ப்பு இன்னும் அனைவருக்கும் சமமாகக் கிடைப்பதில்லை.',
      'அந்த இடைவெளியை நீக்கி, அரசு நிறுவனங்களை வலிமையாகவும், மக்களுக்குப் பதில் சொல்லும் வகையிலும், கடைக்கோடி மனிதருக்கும் எட்டும் வகையில் மாற்றுவதே மக்கள் ஆட்சியின் கடமை என்று கழகம் நம்புகிறது.',
      'நியாயமான பிரதிநிதித்துவம் இருக்கும்போதுதான் உண்மையான ஒற்றுமை பிறக்கும். ஒவ்வொரு மாவட்டமும் ஒவ்வொரு சமூகமும் நேர்மையான வளர்ச்சியைப் பெறும்போது தமிழ்நாடு இன்னும் வலிமையடையும்.',
    ],
  },
  {
    id: 'strengthening-public-education',
    title: 'Strong Government Schools & Meaningful Jobs for Youth',
    tamilTitle: 'அரசுப் பள்ளிகளின் தரமும் இளைஞர்களுக்கான வேலைவாய்ப்பும்',
    category: 'Education',
    tamilCategory: 'கல்வி',
    date: 'Oct 2026',
    tamilDate: 'அக்டோபர் 2026',
    readTime: '4 min read',
    tamilReadTime: '4 நிமிட வாசிப்பு',
    featured: false,
    imageUrl: tvkStudentHonorsImg,
    pullQuote:
      'Education is not a commercial commodity; it is the fundamental right of every student.',
    tamilPullQuote:
      'கல்வி ஒரு வியாபாரப் பொருள் அல்ல; அது ஒவ்வொரு மாணவரின் அடிப்படை உரிமை.',
    takeaways: [
      'Upgrading rural and town government schools with science labs, libraries, and sports grounds.',
      'Practical skill training tied directly to industry jobs in every district.',
      'Supporting first-generation college students with mentorship and guidance.',
    ],
    tamilTakeaways: [
      'கிராமப்புற மற்றும் நகர்ப்புற அரசுப் பள்ளிகளில் அறிவியல் ஆய்வகங்கள், நூலகங்கள் மற்றும் விளையாட்டு மைதானங்களை மேம்படுத்துதல்.',
      'ஒவ்வொரு மாவட்டத்திலும் தொழில் துறைக்கு ஏற்ற நேரடித் திறன் பயிற்சி வழங்குதல்.',
      'முதல் தலைமுறைக் கல்லூரி மாணவர்களுக்கு வழிகாட்டுதல் மற்றும் கல்வி உதவி வழங்குதல்.',
    ],
    excerpt:
      'How investing in public schools, district skill centres, and honest recruitment opens doors for lakhs of Tamil Nadu students.',
    tamilExcerpt:
      'அரசுப் பள்ளிகளை மேம்படுத்துவது, மாவட்ட அளவில் திறன் பயிற்சி மையங்கள் அமைப்பது மற்றும் வெளிப்படையான வேலைவாய்ப்பு உருவாக்குவது குறித்து.',
    content: [
      'Kamarajar proved decades ago that putting a school within reach of every child transforms an entire state in one generation. Today, Tamil Nadu needs that same urgency for quality.',
      'Families should never have to fall into debt just to give their children a decent education. Government schools must offer strong foundations in Tamil, English, science, mathematics, and digital skills.',
      'Alongside schooling, colleges and polytechnics need closer ties with local manufacturing, agriculture technology, healthcare, and software sectors so graduates can find dignified work without leaving their home districts.',
    ],
    tamilContent: [
      'ஒவ்வொரு குழந்தையின் அருகிலும் பள்ளியைக் கொண்டு சென்றால் ஒரு தலைமுறையிலேயே மாநிலத்தின் தலையெழுத்தை மாற்ற முடியும் என்பதை பெருந்தலைவர் காமராஜர் நிரூபித்துக் காட்டினார். இன்று அதே வேகம் கல்வியின் தரத்தை உயர்த்துவதில் தேவைப்படுகிறது.',
      'தங்கள் குழந்தைகளுக்குத் தரமான கல்வி வழங்க எந்தக் குடும்பமும் கடன்படும் நிலை வரக்கூடாது. அரசுப் பள்ளிகளிலேயே தமிழ், ஆங்கிலம், அறிவியல், கணிதம் மற்றும் கணினித் திறன்களில் உறுதியான அடித்தளம் அமைக்கப்பட வேண்டும்.',
      'கல்லூரிகள் மற்றும் பாலிடெக்னிக் நிறுவனங்களை உள்ளூர் உற்பத்தி, வேளாண் தொழில்நுட்பம், மருத்துவம் மற்றும் மென்பொருள் துறைகளுடன் இணைப்பதன் மூலம் பட்டதாரிகள் சொந்த மாவட்டத்திலேயே கண்ணியமான வேலை பெற வழிவகுக்க வேண்டும்.',
    ],
  },
  {
    id: 'vaagai-flag-meaning',
    title: 'The TVK Flag: Twin Elephants & the Vaagai Flower',
    tamilTitle: 'வாகை மலரும் இரு யானைகளும் — கழகக் கொடியின் பொருள்',
    category: 'Ideology',
    tamilCategory: 'கொள்கை',
    date: 'Sep 2026',
    tamilDate: 'செப்டம்பர் 2026',
    readTime: '3 min read',
    tamilReadTime: '3 நிமிட வாசிப்பு',
    featured: false,
    imageUrl: tvkFlagHoistingImg,
    pullQuote:
      'The Vaagai flower signifies righteous victory, while the twin elephants stand for strength and protection of the people.',
    tamilPullQuote:
      'வாகை மலர் தமிழர்களின் வெற்றியையும், இரு யானைகள் மக்கள் பாதுகாப்பையும் குறிக்கின்றன.',
    takeaways: [
      'Deep red represents courage, sacrifice, and commitment to social justice.',
      'Bright yellow stands for Tamil cultural pride, prosperity, and hope.',
      'The Vaagai flower and twin elephants reflect Sangam heritage and collective strength.',
    ],
    tamilTakeaways: [
      'செந்நிறம் துணிவு, தியாகம் மற்றும் சமூக நீதிக்கான உறுதியைக் குறிக்கிறது.',
      'மஞ்சள் நிறம் தமிழர் பண்பாடு, வளம் மற்றும் நம்பிக்கையை வெளிப்படுத்துகிறது.',
      'வாகை மலரும் இரு யானைகளும் சங்க மரபையும் மக்கள் வலிமையையும் உணர்த்துகின்றன.',
    ],
    excerpt:
      'Understanding the history and symbolism woven into the red-and-yellow banner of Tamilaga Vettri Kazhagam.',
    tamilExcerpt:
      'சங்க இலக்கிய வாகை மலர், இரு போர் யானைகள் மற்றும் செந்நிற-மஞ்சள் வண்ணங்களின் வரலாற்றுப் பொருள்.',
    content: [
      'In classical Tamil tradition, the Vaagai flower was worn to mark honourable victory earned through righteousness. Placing it at the heart of the TVK flag connects the movement to Tamil Nadu’s deep cultural roots.',
      'Flanking the Vaagai flower are twin elephants symbolizing steadiness, strength, and the duty to protect every citizen without fear or favour.',
      'The bold red bands at the top and bottom represent determination and social justice, while the yellow band in the middle reflects optimism, light, and shared prosperity.',
    ],
    tamilContent: [
      'சங்கத் தமிழ் மரபில், அறவழியில் பெற்ற வெற்றியின் அடையாளமாக வாகை மலர் சூடப்பட்டது. அந்த வாகை மலரைக் கழகக் கொடியின் மையத்தில் வைத்திருப்பது தமிழ்நாட்டின் தொன்மையான பண்பாட்டோடு இயக்கத்தை இணைக்கிறது.',
      'வாகை மலரின் இருபுறமும் நிற்கும் இரு போர் யானைகள் உறுதி, வலிமை மற்றும் எந்த அச்சமும் பாரபட்சமும் இன்றி மக்களைக் காக்கும் கடமையைக் குறிக்கின்றன.',
      'மேலும் கீழும் உள்ள செந்நிறப் பட்டைகள் உறுதியையும் சமூக நீதியையும், நடுவில் உள்ள மஞ்சள் நிறம் நம்பிக்கை, ஒளி மற்றும் கூட்டு வளத்தையும் உணர்த்துகின்றன.',
    ],
  },
  {
    id: 'our-ideological-leaders',
    title: 'Walking in the Footsteps of Tamil Nadu’s Reformers',
    tamilTitle: 'பெரியார், காமராஜர், அம்பேத்கர், வேலு நாச்சியார், அஞ்சலை அம்மாள் வழிநடத்தலில்',
    category: 'Heritage',
    tamilCategory: 'வரலாறு',
    date: 'Aug 2026',
    tamilDate: 'ஆகஸ்ட் 2026',
    readTime: '5 min read',
    tamilReadTime: '5 நிமிட வாசிப்பு',
    featured: false,
    imageUrl: tvkIdeologyLeadersImg,
    pullQuote:
      'Social justice, integrity, and courage are the enduring lessons passed down by our guiding leaders.',
    tamilPullQuote:
      'சமூக நீதியும், நேர்மையும், வீரமும் நம் தலைவர்களிடமிருந்து கற்றுக்கொண்ட பாடங்கள்.',
    takeaways: [
      'Periyar’s rationalism, women’s rights, and self-respect.',
      'Kamarajar’s integrity, simplicity, and universal school education.',
      'Dr. Ambedkar’s constitutional equality, and the courage of Velu Nachiyar and Anjalai Ammal.',
    ],
    tamilTakeaways: [
      'தந்தை பெரியாரின் பகுத்தறிவு, பெண்ணுரிமை மற்றும் சுயமரியாதை.',
      'பெருந்தலைவர் காமராஜரின் நேர்மை, எளிமை மற்றும் அனைவருக்குமான பள்ளிக் கல்வி.',
      'அண்ணல் அம்பேத்கரின் அரசியலமைப்பு சமத்துவம், வீரமங்கை வேலு நாச்சியார் மற்றும் அஞ்சலை அம்மாளின் துணிவு.',
    ],
    excerpt:
      'Why TVK looks to five towering leaders from social reform, constitutional law, education, and the freedom struggle.',
    tamilExcerpt:
      'சமூக சீர்திருத்தம், கல்விப் புரட்சி, அரசியலமைப்பு சமத்துவம் மற்றும் விடுதலைப் போராட்டத் தலைவர்களின் கொள்கை வழிகாட்டுதல்.',
    content: [
      'A movement is defined by the values it chooses to honour. TVK draws its ideological compass from five extraordinary figures whose lives reshaped society.',
      'From Thanthai Periyar comes the commitment to social justice, women’s empowerment, and questioning inequality. From Perunthalaivar Kamarajar comes clean, selfless administration and education for every village.',
      'From Dr. B.R. Ambedkar comes unwavering faith in constitutional rights and representation. From Rani Velu Nachiyar and freedom fighter Anjalai Ammal come fearless courage and public service in the face of hardship.',
    ],
    tamilContent: [
      'ஒரு இயக்கம் எந்த விழுமியங்களைப் போற்றுகிறது என்பதே அதன் அடையாளத்தைத் தீர்மானிக்கிறது. சமூகத்தை மாற்றியமைத்த ஐந்து மாபெரும் தலைவர்களின் வழிகாட்டுதலை தமிழக வெற்றிக் கழகம் ஏற்றுள்ளது.',
      'தந்தை பெரியாரிடமிருந்து சமூக நீதி, பெண்கள் முன்னேற்றம் மற்றும் ஏற்றத்தாழ்வுகளைக் கேள்வி கேட்கும் துணிவு கிடைக்கிறது. பெருந்தலைவர் காமராஜரிடமிருந்து நேர்மையான, தன்னலமற்ற நிர்வாகமும் கிராமம் தோறும் கல்வியும் வழிகாட்டுகின்றன.',
      'அண்ணல் அம்பேத்கரிடமிருந்து அரசியலமைப்பு உரிமைகள் மற்றும் சம பிரதிநிதித்துவ நம்பிக்கையும், வீரமங்கை வேலு நாச்சியார் மற்றும் தியாகி அஞ்சலை அம்மாளிடமிருந்து அஞ்சா நெஞ்சமும் பொதுச்சேவை உணர்வும் ஊக்கமளிக்கின்றன.',
    ],
  },
  {
    id: 'farmers-water-livelihoods',
    title: 'Protecting Farmers, Water Bodies & Rural Livelihoods',
    tamilTitle: 'விவசாயிகள், நீர்நிலைகள் மற்றும் கிராமப்புற வாழ்வாதாரப் பாதுகாப்பு',
    category: 'Welfare',
    tamilCategory: 'மக்கள் நலன்',
    date: 'Jul 2026',
    tamilDate: 'ஜூலை 2026',
    readTime: '4 min read',
    tamilReadTime: '4 நிமிட வாசிப்பு',
    featured: false,
    imageUrl: heroPortrait,
    pullQuote:
      'Only when agriculture flourishes do our economy and everyday family life remain secure.',
    tamilPullQuote:
      'விவசாயம் செழித்தால்தான் நாட்டின் பொருளாதாரமும் மக்களின் வாழ்க்கையும் நிலைக்கும்.',
    takeaways: [
      'Desilting and protecting lakes, tanks, and canals before every monsoon.',
      'Direct cold-storage and fair procurement prices for small farmers.',
      'Supporting handloom weavers, fishermen, and micro-enterprises.',
    ],
    tamilTakeaways: [
      'ஒவ்வொரு பருவமழைக்கு முன்பும் ஏரிகள், குளங்கள் மற்றும் வாய்க்கால்களைத் தூர்வாரிப் பாதுகாத்தல்.',
      'சிறு விவசாயிகளுக்குக் குளிர்பதனக் கிடங்குகளும் நியாயமான கொள்முதல் விலையும் வழங்குதல்.',
      'கைத்தறி நெசவாளர்கள், மீனவர்கள் மற்றும் சிறு தொழில்களுக்கு உறுதியான ஆதரவு.',
    ],
    excerpt:
      'Practical steps to strengthen agriculture, restore traditional water tanks, and ensure stable incomes in rural Tamil Nadu.',
    tamilExcerpt:
      'ஏரிகள், குளங்கள் தூர்வாருதல், விளைபொருட்களுக்கு நியாயமான விலை மற்றும் கிராமப்புற தொழில்களை வலுப்படுத்துதல்.',
    content: [
      'Across Tamil Nadu’s delta and dryland districts, farmers face unpredictable rainfall, rising input costs, and middlemen who take away fair returns.',
      'Restoring traditional lakes, ponds, and irrigation channels is one of the most practical, long-term investments any administration can make — protecting both drinking water and crop yields.',
      'Combined with cold-storage hubs near farming clusters and transparent procurement, rural families can build secure futures without being forced into distress migration.',
    ],
    tamilContent: [
      'தமிழ்நாட்டின் டெல்டா மற்றும் வறட்சி மாவட்டங்களில் உள்ள விவசாயிகள் பருவமழை மாற்றம், உயரும் இடுபொருள் செலவு மற்றும் இடைத்தரகர் சிக்கல்களால் தொடர்ந்து பாதிக்கப்படுகின்றனர்.',
      'பாரம்பரிய ஏரிகள், குளங்கள் மற்றும் பாசன வாய்க்கால்களை மீட்டெடுப்பது குடிநீரையும் வேளாண் உற்பத்தியையும் ஒருசேரக் காக்கும் நீண்டகால முதலீடாகும்.',
      'விவசாயப் பகுதிகளுக்கு அருகிலேயே குளிர்பதனக் கிடங்குகளும் வெளிப்படையான கொள்முதல் முறையும் அமைக்கப்பட்டால் கிராமப்புறக் குடும்பங்கள் நிலையான வருமானத்துடன் வாழ முடியும்.',
    ],
  },
  {
    id: 'district-ground-work',
    title: 'Grassroots Service Across All 38 Districts',
    tamilTitle: '38 மாவட்டங்களிலும் தொடரும் களப்பணிகள்',
    category: 'Welfare',
    tamilCategory: 'மக்கள் நலன்',
    date: 'Jun 2026',
    tamilDate: 'ஜூன் 2026',
    readTime: '3 min read',
    tamilReadTime: '3 நிமிட வாசிப்பு',
    featured: false,
    imageUrl: tvkPublicRallyImg,
    pullQuote:
      'Real public life is standing with people every single day, not only during elections.',
    tamilPullQuote:
      'தேர்தல் நேரத்தில் மட்டும் அல்ல, எல்லா நாட்களிலும் மக்களோடு நிற்பதே உண்மையான அரசியல்.',
    takeaways: [
      'Student recognition and notebook support across panchayats and wards.',
      'Blood donation camps, medical checkups, and disaster relief efforts.',
      'Listening directly to local civic needs street by street.',
    ],
    tamilTakeaways: [
      'ஊராட்சிகள் மற்றும் வார்டுகளில் மாணவர் பாராட்டு மற்றும் கல்வி உபகரண உதவிகள்.',
      'இரத்த தான முகாம்கள், இலவச மருத்துவப் பரிசோதனை மற்றும் பேரிடர் நிவாரணப் பணிகள்.',
      'வீதி வீதியாக மக்களின் அடிப்படைத் தேவைகளை நேரடியாகக் கேட்டறிதல்.',
    ],
    excerpt:
      'How local TVK volunteers are staying connected with neighbourhoods through everyday community help and public dialogue.',
    tamilExcerpt:
      'மாணவர் உதவி, மருத்துவ முகாம்கள் மற்றும் பேரிடர் கால உதவிகள் மூலம் மக்களுடன் இணைந்து நிற்கும் கழகத் தொண்டர்கள்.',
    content: [
      'Politics should never be something people see only once every five years. Real public life happens every day at the ward and village level.',
      'Across Tamil Nadu, TVK cadres and youth wings organize student support drives, blood donation camps, evening study centres, and emergency flood relief whenever neighbours need a helping hand.',
      'Staying close to people on the ground keeps the movement honest, humble, and focused on solving real problems.',
    ],
    tamilContent: [
      'ஐந்து ஆண்டுகளுக்கு ஒருமுறை மட்டும் மக்களைச் சந்திப்பது அரசியல் அல்ல. வார்டு மற்றும் கிராம அளவில் தினசரி மக்களுடன் இணைந்து நிற்பதே உண்மையான பொதுவாழ்வு.',
      'தமிழ்நாடு முழுவதும் உள்ள கழகத் தொண்டர்களும் இளைஞரணியினரும் மாணவர் கல்வி உதவிகள், இரத்த தான முகாம்கள், மாலை நேரப் படிப்பு மையங்கள் மற்றும் மழை வெள்ள நிவாரணப் பணிகளில் தொடர்ந்து ஈடுபட்டு வருகின்றனர்.',
      'மக்களோடு களத்தில் நிற்பது இயக்கத்தை எப்போதும் எளிமையாகவும், நேர்மையாகவும், உண்மையான பிரச்சினைகளைத் தீர்க்கும் பாதையிலும் வைத்திருக்கிறது.',
    ],
  },
];

export const BLOG_POSTS = [...CORE_BLOG_POSTS, ...EXTENDED_BLOG_POSTS];

export const HERITAGE_PILLARS = [
  {
    id: 'pillar-people',
    eyebrowEn: 'People First',
    eyebrowTa: 'மக்கள் நலன்',
    titleEn: 'Transparent, Citizen-Friendly Services',
    titleTa: 'வெளிப்படையான மக்கள் சேவை',
    descriptionEn:
      'Every household benefits from clean drinking water, dependable hospitals, safe roads, and smooth, timely digital public services.',
    descriptionTa:
      'தூய குடிநீர், தரமான மருத்துவமனைகள், பாதுகாப்பான சாலைகள் மற்றும் எளிமையான, வெளிப்படையான டிஜிட்டல் பொதுச் சேவைகள் ஒவ்வொரு குடும்பத்திற்கும் பயனளிக்கும்.',
    highlightsEn: [
      'Transparent, digital-first approach to everyday citizen services',
      'Faster, clear delivery of welfare schemes to eligible families',
      'Regular district-level citizen support and help desks',
    ],
    highlightsTa: [
      'பொதுச் சேவைகளில் வெளிப்படையான டிஜிட்டல் நடைமுறை',
      'நலத்திட்டங்கள் தகுதியான மக்களை நேரடியாகச் சென்றடைதல்',
      'மாவட்ட அளவில் மக்களின் தேவைகளைத் தீர்க்கும் உதவி மையங்கள்',
    ],
    imageUrl: heroPortrait,
  },
  {
    id: 'pillar-youth',
    eyebrowEn: 'Education & Youth',
    eyebrowTa: 'கல்வியும் இளைஞர்களும்',
    titleEn: 'Equal Opportunity for Every Student',
    titleTa: 'ஒவ்வொரு மாணவருக்கும் சமமான வாய்ப்பு',
    descriptionEn:
      'Upgrading government schools and colleges so that a child from a remote village has the exact same academic and career opportunities as anyone in a metro city.',
    descriptionTa:
      'கிராமப்புற அரசுப் பள்ளியில் படிக்கும் மாணவருக்கும், பெருநகர மாணவருக்கும் இணையான தரமான கல்வியும் வேலைவாய்ப்பும் கிடைக்க வேண்டும்.',
    highlightsEn: [
      'Modern labs, digital classrooms, and active libraries in public schools',
      'District skill hubs connecting graduates directly with employers',
      'Merit encouragement and scholarship support for first-generation learners',
    ],
    highlightsTa: [
      'அரசுப் பள்ளிகளில் நவீன ஆய்வகங்கள், நூலகங்கள் மற்றும் கணினி வசதி',
      'பட்டதாரி இளைஞர்களுக்கு சொந்த மாவட்டத்திலேயே வேலைவாய்ப்புப் பயிற்சி',
      'முதல் தலைமுறை மாணவர்களுக்கான கல்வி உதவி மற்றும் வழிகாட்டுதல்',
    ],
    imageUrl: galleryVictoryImg,
  },
  {
    id: 'pillar-heritage',
    eyebrowEn: 'Ideological Roots',
    eyebrowTa: 'கொள்கை வழிகாட்டிகள்',
    titleEn: 'Social Justice, Harmony & Women’s Dignity',
    titleTa: 'சமூக நீதி, ஒற்றுமை மற்றும் பெண்கள் முன்னேற்றம்',
    descriptionEn:
      'Rooted in the ideals of Periyar, Kamarajar, Dr. Ambedkar, Velu Nachiyar, and Anjalai Ammal — building a peaceful, inclusive Tamil Nadu where every community thrives with dignity.',
    descriptionTa:
      'பெரியார், காமராஜர், அம்பேத்கர், வேலு நாச்சியார், அஞ்சலை அம்மாள் ஆகியோரின் சிந்தனைகளைப் பின்பற்றி, அனைத்து மக்களும் அமைதியுடனும் சுயமரியாதையுடனும் வாழும் தமிழ்நாடு.',
    highlightsEn: [
      'Unwavering protection of secular harmony and social justice',
      'Safe public transport, workspaces, and equal leadership for women',
      'Respect for Tamil language, heritage, and state rights',
    ],
    highlightsTa: [
      'மதச்சார்பற்ற நல்லிணக்கம் மற்றும் சமூக நீதிக்கு உறுதியான பாதுகாப்பு',
      'பெண்களுக்குப் பாதுகாப்பான பொதுவெளி மற்றும் சமமான தலைமைப் பங்கு',
      'தமிழ் மொழி, பண்பாடு மற்றும் மாநில உரிமைகளைக் காத்தல்',
    ],
    imageUrl: galleryVisionImg,
  },
];

export const JOURNEY_MILESTONES = [
  {
    yearEn: 'Feb 2024',
    yearTa: 'பிப்ரவரி 2024',
    titleEn: 'Party Launch',
    titleTa: 'கழகம் தொடக்கம்',
    summaryEn:
      'Tamilaga Vettri Kazhagam was formally launched on February 2, 2024 with a pledge to serve the people of Tamil Nadu.',
    summaryTa:
      '2024 பிப்ரவரி 2 அன்று தமிழக மக்களின் நலனுக்காகத் தமிழக வெற்றிக் கழகம் அதிகாரப்பூர்வமாகத் தொடங்கப்பட்டது.',
    imageUrl: heroBgTexture,
  },
  {
    yearEn: 'Aug 2024',
    yearTa: 'ஆகஸ்ட் 2024',
    titleEn: 'Flag & Anthem Unveil',
    titleTa: 'கொடி மற்றும் பாடல் அறிமுகம்',
    summaryEn:
      'Unveiled the red-and-yellow TVK flag featuring the Vaagai flower and twin elephants along with the party anthem at Panaiyur.',
    summaryTa:
      'பனையூரில் வாகை மலர் மற்றும் இரு யானைகள் பொறிக்கப்பட்ட கழகக் கொடியும், கழகப் பாடலும் அறிமுகப்படுத்தப்பட்டன.',
    imageUrl: tvkFlagHoistingImg,
  },
  {
    yearEn: 'Oct 2024',
    yearTa: 'அக்டோபர் 2024',
    titleEn: 'Vikravandi State Conference',
    titleTa: 'விக்ரவாண்டி முதல் மாநில மாநாடு',
    summaryEn:
      'Lakhs of citizens and cadres gathered at Vikravandi where TVK announced its ideological leaders, principles, and vision for Tamil Nadu.',
    summaryTa:
      'லட்சக்கணக்கான மக்கள் கூடிய விக்ரவாண்டி முதல் மாநில மாநாட்டில் கழகத்தின் கொள்கை வழிகாட்டிகளும் செயல் திட்டங்களும் அறிவிக்கப்பட்டன.',
    imageUrl: tvkVikravandiImg,
  },
  {
    yearEn: '2025 – 2026',
    yearTa: '2025 – 2026',
    titleEn: 'Statewide District Outreach',
    titleTa: '38 மாவட்டங்களில் மக்கள் சந்திப்பு',
    summaryEn:
      'Strengthening booth committees, youth and women wings, and continuous welfare outreach across every constituency.',
    summaryTa:
      'அனைத்துத் தொகுதிகளிலும் கிளைக் கழகங்களை வலுப்படுத்தி, இளைஞர் மற்றும் மகளிர் அணிகளுடன் தொடர் மக்கள் நலப் பணிகள்.',
    imageUrl: tvkPublicRallyImg,
  },
];

export const POSTER_FAQ = [
  {
    questionEn: 'When was Tamilaga Vettri Kazhagam (TVK) founded?',
    questionTa: 'தமிழக வெற்றிக் கழகம் எப்போது தொடங்கப்பட்டது?',
    answerEn:
      'Tamilaga Vettri Kazhagam was founded on February 2, 2024, and held its historic First State Conference in Vikravandi in October 2024.',
    answerTa:
      'தமிழக வெற்றிக் கழகம் 2024 பிப்ரவரி 2 அன்று தொடங்கப்பட்டது. இதன் முதல் மாநில மாநாடு 2024 அக்டோபரில் விக்ரவாண்டியில் நடைபெற்றது.',
  },
  {
    questionEn: 'What is the core ideology of TVK?',
    questionTa: 'தமிழக வெற்றிக் கழகத்தின் அடிப்படைக் கொள்கை என்ன?',
    answerEn:
      'TVK stands on "All lives are equal by birth" — upholding social justice, secular harmony, quality public education, women’s safety, and corruption-free governance.',
    answerTa:
      '“பிறப்பொக்கும் எல்லா உயிர்க்கும்” என்ற சமத்துவக் கோட்பாட்டின் கீழ் சமூக நீதி, மதச்சார்பின்மை, தரமான கல்வி, பெண்கள் பாதுகாப்பு மற்றும் ஊழலற்ற நிர்வாகம் ஆகியவையே கழகத்தின் அடிப்படைக் கொள்கைகள்.',
  },
  {
    questionEn: 'Who are TVK’s ideological leaders?',
    questionTa: 'கழகத்தின் கொள்கை வழிகாட்டிகள் யார்?',
    answerEn:
      'Thanthai Periyar, Perunthalaivar Kamarajar, Dr. B.R. Ambedkar, Veeramangai Velu Nachiyar, and freedom fighter Anjalai Ammal.',
    answerTa:
      'தந்தை பெரியார், பெருந்தலைவர் காமராஜர், அண்ணல் அம்பேத்கர், வீரமங்கை வேலு நாச்சியார் மற்றும் தியாகி அஞ்சலை அம்மாள் ஆகியோர் கழகத்தின் கொள்கை வழிகாட்டிகள்.',
  },
  {
    questionEn: 'What do the symbols on the TVK flag represent?',
    questionTa: 'கழகக் கொடியில் உள்ள சின்னங்கள் எதைக் குறிக்கின்றன?',
    answerEn:
      'The red stands for determination and social justice, the yellow stands for hope and prosperity, the Vaagai flower represents honourable victory in Tamil heritage, and the twin elephants symbolize strength and protection of the people.',
    answerTa:
      'செந்நிறம் உறுதியையும் சமூக நீதியையும், மஞ்சள் நிறம் நம்பிக்கையையும் வளத்தையும், வாகை மலர் தமிழர் வெற்றியையும், இரு யானைகள் மக்கள் பாதுகாப்பையும் குறிக்கின்றன.',
  },
  {
    questionEn: 'What is TVK’s approach to school and higher education?',
    questionTa: 'பள்ளி மற்றும் உயர்கல்வியில் தமிழக வெற்றிக் கழகத்தின் அணுகுமுறை என்ன?',
    answerEn:
      'TVK focuses on strengthening government schools with labs, libraries, permanent teachers, and bilingual Tamil-English fluency, while protecting state autonomy in education and lowering costs for families.',
    answerTa:
      'அரசுப் பள்ளிகளில் நவீன ஆய்வகங்கள், நூலகங்கள், நிரந்தர ஆசிரியர்கள் மற்றும் தமிழ்-ஆங்கில இருமொழித் திறனை வலுப்படுத்தி, குடும்பங்களின் கல்விச் செலவைக் குறைப்பதும் மாநிலக் கல்வி உரிமையைக் காப்பதுமே கழகத்தின் நோக்கம்.',
  },
  {
    questionEn: 'What is TVK’s language policy for Tamil Nadu?',
    questionTa: 'மொழிக் கொள்கையில் தமிழக வெற்றிக் கழகத்தின் நிலைப்பாடு என்ன?',
    answerEn:
      'TVK firmly upholds the two-language policy — strong Tamil alongside global English proficiency — while opposing any forced imposition of a third language.',
    answerTa:
      'தமிழ் மற்றும் ஆங்கிலம் ஆகிய இருமொழிக் கொள்கையைக் கழகம் உறுதியாக ஆதரிக்கிறது; எந்த மொழியையும் கட்டாயமாகத் திணிப்பதை எதிர்க்கிறது.',
  },
  {
    questionEn: 'How does TVK plan to support farmers and rural water bodies?',
    questionTa: 'விவசாயிகள் மற்றும் நீர்நிலைகளைக் காக்க கழகத்தின் திட்டம் என்ன?',
    answerEn:
      'Annual pre-monsoon desilting of lakes and canals with village oversight, roofed paddy procurement centres, decentralized cold storage, fair crop prices, and firm legal defence of inter-state river rights.',
    answerTa:
      'கிராம அளவிலான கண்காணிப்புடன் ஏரி-குளங்கள் தூர்வாரல், மூடிய நேரடி நெல் கொள்முதல் நிலையங்கள், குளிர்பதனக் கிடங்குகள், நியாயமான பயிர் விலை மற்றும் மாநில நதிநீர் உரிமைப் பாதுகாப்பு.',
  },
  {
    questionEn: 'What steps are proposed for youth employment across districts?',
    questionTa: 'மாவட்டந்தோறும் இளைஞர்களுக்கு வேலைவாய்ப்பு உருவாக்க என்ன திட்டம்?',
    answerEn:
      'Decentralized IT, EV, electronics, and agro-industrial parks across Tier-2 and Tier-3 towns, leak-proof calendar-bound public exams, and fair power tariffs and credit for MSMEs.',
    answerTa:
      'இரண்டாம்-மூன்றாம் நிலை நகரங்களில் IT, மின்சார வாகனம் மற்றும் வேளாண் தொழில் பூங்காக்கள், வினாத்தாள் கசிவில்லா அரசுத் தேர்வுகள் மற்றும் சிறு தொழில்களுக்கு நியாயமான மின்கட்டணம்-கடன் உதவி.',
  },
  {
    questionEn: 'How are women’s safety and economic independence supported?',
    questionTa: 'பெண்கள் பாதுகாப்பு மற்றும் முன்னேற்றத்திற்கு எவ்வாறு முன்னுரிமை அளிக்கப்படுகிறது?',
    answerEn:
      'Well-lit streets, monitored transit hubs, supportive women’s help desks, working-women’s hostels, and direct retail plus credit support for women’s self-help groups.',
    answerTa:
      'ஒளிரும் தெருவிளக்குகள், கண்காணிக்கப்படும் போக்குவரத்து மையங்கள், மகளிர் உதவி மையங்கள், பாதுகாப்பான விடுதிகள் மற்றும் மகளிர் சுயஉதவிக் குழுக்களுக்கு நேரடிச் சந்தை வாய்ப்புகள்.',
  },
  {
    questionEn: 'What initiatives promote youth wellness and substance-free campuses?',
    questionTa: 'இளைஞர் நலன் மற்றும் போதையற்ற கல்வி வளாகங்களுக்கு என்ன முயற்சிகள் உள்ளன?',
    answerEn:
      'Campus wellness awareness drives with parents and teachers, free confidential district counselling centres, and vibrant village sports grounds for youth.',
    answerTa:
      'பெற்றோர்-ஆசிரியர் இணைந்த பள்ளி-கல்லூரி விழிப்புணர்வு முகாம்கள், இலவச மாவட்ட ஆலோசனை மையங்கள் மற்றும் கிராமம் தோறும் விளையாட்டு மைதானங்கள்.',
  },
  {
    questionEn: 'How can coastal fishing communities and handloom weavers be supported?',
    questionTa: 'மீனவர்கள் மற்றும் கைத்தறி நெசவாளர்களுக்கு என்ன ஆதரவுத் திட்டங்கள் முன்மொழியப்படுகின்றன?',
    answerEn:
      'Satellite marine weather beacons, modernized harbours and cold chains for coastal villages, alongside subsidized yarn banks, GI promotion, and cooperative procurement for handloom weavers.',
    answerTa:
      'மீனவர்களுக்கு செயற்கைக்கோள் வானிலை எச்சரிக்கை, நவீன துறைமுகங்கள் மற்றும் குளிர்பதன வசதி; கைத்தறி நெசவாளர்களுக்கு மானிய நூல் வங்கி, புவிசார் மேம்பாடு மற்றும் கூட்டுறவு கொள்முதல்.',
  },
  {
    questionEn: 'How can everyday public services be made faster and more transparent?',
    questionTa: 'பொது அலுவலகச் சேவைகளை எவ்வாறு விரைவாகவும் வெளிப்படையாகவும் மாற்றலாம்?',
    answerEn:
      'Time-bound digital tracking for pattas, certificates, and pensions, open online infrastructure dashboards, and active participatory village gram sabhas.',
    answerTa:
      'பட்டா, சான்றிதழ், ஓய்வூதியங்களுக்குக் காலவரையறை ஆன்லைன் கண்காணிப்பு, பொதுப்பணித் திட்டங்களை இணையத்தில் வெளியிடுதல் மற்றும் கிராம சபைகளின் பங்கேற்பு.',
  },
  {
    questionEn: 'What is TVK’s commitment to public healthcare?',
    questionTa: 'அரசு மருத்துவம் மற்றும் சுகாதாரத்தில் கழகத்தின் உறுதிமொழி என்ன?',
    answerEn:
      'Upgrading Primary Health Centres with 24/7 duty doctors, diagnostics, and full generic medicine stocks, alongside preventive camps for diabetes, heart health, and maternal nutrition.',
    answerTa:
      'ஆரம்ப சுகாதார நிலையங்களில் 24 மணி நேர மருத்துவர், ஆய்வகப் பரிசோதனை மற்றும் முழு மருந்து இருப்பு; சர்க்கரை நோய், இதயப் பாதுகாப்பு மற்றும் தாய்-சேய் ஊட்டச்சத்து முகாம்கள்.',
  },
  {
    questionEn: 'How does TVK view environmental and river protection?',
    questionTa: 'சுற்றுச்சூழல் மற்றும் ஆறுகள் பாதுகாப்பில் கழகத்தின் பார்வை என்ன?',
    answerEn:
      'Zero-liquid-discharge norms for polluting units, protecting Western and Eastern Ghats forests and coastal wetlands, scientific urban stormwater drainage, and rooftop solar expansion.',
    answerTa:
      'ஆறுகளில் கழிவுநீர் கலப்பைத் தடுத்தல், மேற்கு-கிழக்குத் தொடர்ச்சி மலைக்காடுகள் & சதுப்பு நிலங்களைக் காத்தல், அறிவியல் மழைநீர் வடிகால் மற்றும் சூரிய மின்சக்தி விரிவாக்கம்.',
  },
  {
    questionEn: 'What support is planned for senior citizens and differently-abled people?',
    questionTa: 'முதியோர் மற்றும் மாற்றுத்திறனாளிகளுக்கு என்ன நலத்திட்டங்கள் உள்ளன?',
    answerEn:
      'Punctual direct monthly pensions, wheelchair-accessible public buildings and transit stations, free assistive devices, doorstep chronic-care medicines, and fair job opportunities.',
    answerTa:
      'மாதம் தவறாத நேரடி ஓய்வூதியம், சக்கர நாற்காலி அணுகல் வசதிகள், இலவச உதவி உபகரணங்கள், முதியோருக்கு வீட்டிற்கே மருந்து வழங்கல் மற்றும் நியாயமான வேலைவாய்ப்பு.',
  },
  {
    questionEn: 'Who runs this website and the TVK Poster App?',
    questionTa: 'இந்த இணையதளத்தையும் TVK Poster App-ஐயும் யார் இயக்குகிறார்கள்?',
    answerEn:
      'This is an independent community & poster hub created and maintained by RabbitQR (Coimbatore, Tamil Nadu) to share creative posters and constructive bilingual content. It is not an official political party portal.',
    answerTa:
      'இது கோயம்புத்தூரைச் சேர்ந்த RabbitQR குழுவால் உருவாக்கப்பட்ட சுயாதீன சமூக மற்றும் போஸ்டர் தளமாகும். இது எந்த அரசியல் கட்சியின் அதிகாரப்பூர்வ இணையதளமும் அல்ல.',
  },
];
