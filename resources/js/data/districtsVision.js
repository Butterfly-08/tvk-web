/**
 * Regional Development Vision Across All 38 Districts of Tamil Nadu.
 * Grounded in real local economies, water bodies, livelihoods, and civic needs (pure EN + pure TA).
 */

export const DISTRICT_ZONES = [
  { id: 'All', en: 'All 38 Districts', ta: 'அனைத்து 38 மாவட்டங்கள்' },
  { id: 'North', en: 'North Tamil Nadu', ta: 'வட தமிழ்நாடு' },
  { id: 'West', en: 'West / Kongu', ta: 'மேற்கு / கொங்கு மண்டலம்' },
  { id: 'Central', en: 'Central & Delta', ta: 'மத்திய & டெல்டா மண்டலம்' },
  { id: 'South', en: 'South Tamil Nadu', ta: 'தென் தமிழ்நாடு' },
];

export const DISTRICTS_VISION = [
  /* ===================== NORTH TAMIL NADU (10) ===================== */
  {
    id: 'chennai',
    zone: 'North',
    nameEn: 'Chennai',
    nameTa: 'சென்னை',
    focusEn: 'Flood-Free Drainage, Clean Waterways & Affordable Transit',
    focusTa: 'வெள்ளத் தடுப்பு, தூய நீர்வழிப் பாதைகள் மற்றும் எளிய பொதுப் போக்குவரத்து',
    overviewEn:
      'Transforming Chennai into a monsoon-resilient capital by restoring the Cooum, Adyar, Buckingham Canal, and Pallikaranai marshland while expanding last-mile electric bus connectivity and affordable housing for working families.',
    overviewTa:
      'கூவம், அடையாறு, பக்கிங்ஹாம் கால்வாய் மற்றும் பள்ளிக்கரணை சதுப்பு நிலத்தை மீட்டெடுத்து மழை வெள்ளப் பாதிப்பற்ற சென்னையை உருவாக்குதல்; உழைக்கும் மக்களுக்கு மின்சாரப் பேருந்து மற்றும் பாதுகாப்பான குடியிருப்பு.',
    prioritiesEn: [
      'Integrated watershed-based stormwater drainage across North, Central, and South Chennai',
      'Clean drinking water, modern corporation schools, and upgraded neighbourhood clinics',
      'Safe coastal livelihood support for Ennore, Royapuram, and Marina fishing hamlets',
    ],
    prioritiesTa: [
      'வட, மத்திய மற்றும் தென் சென்னையில் ஒருங்கிணைந்த மழைநீர் வடிகால் மற்றும் ஏரி மீட்பு',
      'தூய குடிநீர், நவீன மாநகராட்சிப் பள்ளிகள் மற்றும் பகுதி மருத்துவமனைகள்',
      'எண்ணூர், இராயபுரம், மெரினா மீனவக் குப்பங்களுக்குப் பாதுகாப்பான கடலோர வாழ்வாதாரம்',
    ],
  },
  {
    id: 'chengalpattu',
    zone: 'North',
    nameEn: 'Chengalpattu',
    nameTa: 'செங்கல்பட்டு',
    focusEn: 'Planned Urban Growth, Lake Conservation & Industrial Jobs',
    focusTa: 'திட்டமிட்ட நகர வளர்ச்சி, ஏரிகள் பாதுகாப்பு மற்றும் தொழிற்சாலை வேலைவாய்ப்பு',
    overviewEn:
      'Balancing rapid suburban growth along OMR, GST Road, and ECR with strict lake protection, improved suburban rail/bus frequency, and local hiring pathways in automotive and IT corridors.',
    overviewTa:
      'OMR, GST மற்றும் ECR பகுதிகளின் வேகமான நகர வளர்ச்சிக்கு இணையாக ஏரிகளைக் காத்து, புறநகர் போக்குவரத்தை மேம்படுத்தி, உள்ளூர் இளைஞர்களுக்குத் தொழில் மற்றும் IT வேலைவாய்ப்புகளை உருவாக்குதல்.',
    prioritiesEn: [
      'Protect Madurantakam, Chembarambakkam catchment tanks, and suburban wetlands',
      'Expand government hospitals and colleges in Tambaram, Guduvanchery, and Chengalpattu',
      'Support Mahabalipuram stone sculptors and coastal fishing communities',
    ],
    prioritiesTa: [
      'மதுராந்தகம் ஏரி மற்றும் புறநகர் நீர்நிலைகளை ஆக்கிரமிப்பிலிருந்து பாதுகாத்தல்',
      'தாம்பரம், கூடுவாஞ்சேரி, செங்கல்பட்டு பகுதிகளில் அரசு மருத்துவம் & கல்லூரி விரிவாக்கம்',
      'மாமல்லபுரம் சிற்பக் கலைஞர்கள் மற்றும் கடலோர மீனவ மக்களுக்கு வாழ்வாதார ஆதரவு',
    ],
  },
  {
    id: 'kanchipuram',
    zone: 'North',
    nameEn: 'Kanchipuram',
    nameTa: 'காஞ்சிபுரம்',
    focusEn: 'Silk Handloom Revival, Temple Heritage & Industrial Welfare',
    focusTa: 'பட்டு கைத்தறி வளர்ச்சி, பண்பாட்டுப் பாதுகாப்பு மற்றும் தொழிலாளர் நலன்',
    overviewEn:
      'Protecting world-famous Kanchipuram silk handloom weavers from yarn inflation and fake powerloom copies while ensuring fair wages and civic amenities around Sriperumbudur industrial hubs.',
    overviewTa:
      'உலகப் புகழ்பெற்ற காஞ்சிபுரம் பட்டு கைத்தறி நெசவாளர்களை நூல் விலை உயர்வு மற்றும் போலித் தயாரிப்புகளிலிருந்து காப்பதுடன், ஸ்ரீபெரும்புதூர் தொழிலாளர்களுக்குப் பாதுகாப்பான வசதிகள்.',
    prioritiesEn: [
      'Subsidized pure silk & zari yarn banks and GI-verified global marketing for weavers',
      'Restore Palar basin tanks and prevent industrial groundwater contamination',
      'Improve transport, housing, and healthcare for Sriperumbudur factory workers',
    ],
    prioritiesTa: [
      'நெசவாளர்களுக்கு மானியப் பட்டு-ஜரிகை நூல் வங்கி மற்றும் புவிசார் குறியீடு பாதுகாப்பு',
      'பாலாறு படுகை ஏரிகளைத் தூர்வாரி நிலத்தடி நீர் மாசடைவதைத் தடுத்தல்',
      'ஸ்ரீபெரும்புதூர் தொழிற்சாலைத் தொழிலாளர்களுக்குப் போக்குவரத்து & மருத்துவ வசதிகள்',
    ],
  },
  {
    id: 'tiruvallur',
    zone: 'North',
    nameEn: 'Tiruvallur',
    nameTa: 'திருவள்ளூர்',
    focusEn: 'Reservoir Protection, Farming & Safe Industrial Corridors',
    focusTa: 'நீர்த்தேக்கப் பாதுகாப்பு, விவசாயம் மற்றும் பாதுகாப்பான தொழில் மண்டலம்',
    overviewEn:
      'Safeguarding Poondi, Red Hills, and Cholavaram reservoirs that supply Chennai’s drinking water while modernizing rural agriculture and enforcing strict pollution safeguards in Ennore-Gummidipoondi industrial belts.',
    overviewTa:
      'பூண்டி, புழல், சோழவரம் நீர்த்தேக்கங்களைப் பாதுகாத்து, கிராமப்புற விவசாயத்தை மேம்படுத்தி, எண்ணூர்-கும்மிடிப்பூண்டி தொழிற்சாலைப் பகுதிகளில் கடுமையான சுற்றுச்சூழல் பாதுகாப்பு.',
    prioritiesEn: [
      'Zero-tolerance enforcement against industrial air and water pollution in Ennore belt',
      'Strengthen paddy & vegetable procurement markets in Tiruttani and Ponneri',
      'Expand suburban rail/bus links connecting Avadi, Tiruvallur, and Gummidipoondi',
    ],
    prioritiesTa: [
      'எண்ணூர்-மணலி பகுதியில் தொழிற்சாலை காற்று மற்றும் நீர் மாசுபாட்டை முற்றிலும் தடுத்தல்',
      'திருத்தணி, பொன்னேரி பகுதிகளில் நெல் மற்றும் காய்கறி நேரடிக் கொள்முதல் மையங்கள்',
      'ஆவடி, திருவள்ளூர், கும்மிடிப்பூண்டி பகுதிகளுக்கு விரைவான புறநகர் போக்குவரத்து',
    ],
  },
  {
    id: 'vellore',
    zone: 'North',
    nameEn: 'Vellore',
    nameTa: 'வேலூர்',
    focusEn: 'Healthcare Leadership, Palar Restoration & Youth Tech Jobs',
    focusTa: 'மருத்துவத் தரம், பாலாறு மீட்பு மற்றும் இளைஞர் தொழில்நுட்ப வேலைவாய்ப்பு',
    overviewEn:
      'Rejuvenating the Palar river basin through check-dams and zero-discharge industrial norms while building on Vellore’s strengths in education and healthcare to attract IT and bio-medical jobs.',
    overviewTa:
      'தடுப்பணைகள் மற்றும் கழிவுநீர் தடுப்பு மூலம் பாலாற்றை மீட்டெடுத்து, வேலூரின் கல்வி மற்றும் மருத்துவத் திறனைக் கொண்டு IT மற்றும் மருத்துவத் தொழில்நுட்ப வேலைவாய்ப்புகளை உருவாக்குதல்.',
    prioritiesEn: [
      'Build Palar check-dams and enforce strict effluent treatment across tanneries',
      'Expand software, medical-device, and startup incubation parks for local graduates',
      'Preserve Vellore Fort heritage and upgrade urban drinking water distribution',
    ],
    prioritiesTa: [
      'பாலாற்றில் தடுப்பணைகள் அமைத்து தோல் தொழிற்சாலைக் கழிவுகள் கலப்பதைத் தடுத்தல்',
      'உள்ளூர் பட்டதாரிகளுக்காக மென்பொருள் மற்றும் மருத்துவக் கருவித் தொழில் பூங்காக்கள்',
      'வேலூர் கோட்டை பாரம்பரியத்தைப் பாதுகாத்து நகரக் குடிநீர் விநியோகத்தை மேம்படுத்துதல்',
    ],
  },
  {
    id: 'ranipet',
    zone: 'North',
    nameEn: 'Ranipet',
    nameTa: 'ராணிப்பேட்டை',
    focusEn: 'Clean Industrial Remediation, MSMEs & Rural Irrigation',
    focusTa: 'சுற்றுச்சூழல் மீட்பு, சிறு தொழில் வளர்ச்சி மற்றும் கிராமப் பாசனம்',
    overviewEn:
      'Remedying legacy chromium and industrial waste sites scientifically while supporting SIPCOT MSMEs, footwear/engineering workers, and irrigation tanks across Arakkonam, Walajah, and Arcot.',
    overviewTa:
      'பழைய தொழிற்சாலைக் கழிவுப் பகுதிகளை அறிவியல் பூர்வமாகத் தூய்மைப்படுத்தி, சிப்காட் சிறு தொழிலாளர்கள் மற்றும் அரக்கோணம், வாலாஜா, ஆற்காடு விவசாயிகளுக்குப் பாதுகாப்பு.',
    prioritiesEn: [
      'Scientific soil and groundwater remediation around legacy industrial waste zones',
      'Better workplace safety, ESI healthcare, and transport for industrial workers',
      'Desilt Kaveripakkam and Palar feeder tanks to revive agriculture',
    ],
    prioritiesTa: [
      'பழைய தொழிற்சாலைக் கழிவுப் பகுதிகளில் மண் மற்றும் நிலத்தடி நீர் மீட்புத் திட்டம்',
      'தொழிற்சாலைத் தொழிலாளர்களுக்குப் பாதுகாப்பு, மருத்துவம் மற்றும் போக்குவரத்து வசதி',
      'காவேரிப்பாக்கம் ஏரி மற்றும் பாசனக் கால்வாய்களைத் தூர்வாரி விவசாயம் காத்தல்',
    ],
  },
  {
    id: 'tirupattur',
    zone: 'North',
    nameEn: 'Tirupattur',
    nameTa: 'திருப்பத்தூர்',
    focusEn: 'Yelagiri Eco-Tourism, Hill Welfare & Local Employment',
    focusTa: 'ஏலகிரி சூழல் சுற்றுலா, மலைவாழ் மக்கள் நலன் மற்றும் உள்ளூர் வேலைவாய்ப்பு',
    overviewEn:
      'Improving rural water security and local employment across Vaniyambadi, Ambur, and Tirupattur while supporting sustainable eco-tourism and tribal education in the Yelagiri hills.',
    overviewTa:
      'வாணியம்பாடி, ஆம்பூர், திருப்பத்தூர் பகுதிகளில் குடிநீர் மற்றும் உள்ளூர் வேலைவாய்ப்பை வலுப்படுத்தி, ஏலகிரி மலைவாழ் மக்களுக்கான கல்வி மற்றும் சூழல் சுற்றுலாவை மேம்படுத்துதல்.',
    prioritiesEn: [
      'Upgrade schools, roads, and 24/7 health clinics across Yelagiri and Jawadhu hill villages',
      'Support footwear & leather workers with fair wages, safety, and skill upgrades',
      'Develop agro-processing units for coconut, sugarcane, and tamarind farmers',
    ],
    prioritiesTa: [
      'ஏலகிரி மற்றும் ஜவ்வாது மலைக் கிராமங்களில் பள்ளிகள், சாலைகள் & 24 மணி நேர மருத்துவம்',
      'காலணி மற்றும் தோல் தொழிலாளர்களுக்கு நியாயமான ஊதியம் மற்றும் பாதுகாப்பு',
      'தென்னை, கரும்பு, புளி விவசாயிகளுக்கான மதிப்புக்கூட்டுத் தொழில் மையங்கள்',
    ],
  },
  {
    id: 'tiruvannamalai',
    zone: 'North',
    nameEn: 'Tiruvannamalai',
    nameTa: 'திருவண்ணாமலை',
    focusEn: 'Pilgrim Infrastructure, Agriculture & Jawadhu Hills Welfare',
    focusTa: 'ஆன்மீகச் சுற்றுலா வசதி, விவசாயம் மற்றும் ஜவ்வாது மலை நலன்',
    overviewEn:
      'Creating clean, well-managed civic amenities for lakhs of Girivalam visitors while investing heavily in Sathanur irrigation canals, groundnut/paddy processing, and Jawadhu Hills tribal welfare.',
    overviewTa:
      'கிரிவலம் வரும் லட்சக்கணக்கான பக்தர்களுக்குச் சுத்தமான அடிப்படை வசதிகள் அமைப்பதுடன், சாத்தனூர் பாசனக் கால்வாய்கள், நிலக்கடலை-நெல் விவசாயம் மற்றும் ஜவ்வாது மலை மக்களின் வளர்ச்சி.',
    prioritiesEn: [
      'Clean sanitation, drinking water, and traffic planning for Girivalam and Karthigai Deepam',
      'Modernize Sathanur Dam canals and establish groundnut & paddy agro-hubs',
      'Expand hostels, schools, and road connectivity across Jawadhu Hills panchayats',
    ],
    prioritiesTa: [
      'கிரிவலம் மற்றும் கார்த்திகை தீபப் பக்தர்களுக்குத் தூய குடிநீர், கழிப்பறை & போக்குவரத்து',
      'சாத்தனூர் அணை பாசனக் கால்வாய்கள் சீரமைப்பு & நிலக்கடலை மதிப்புக்கூட்டு மையம்',
      'ஜவ்வாது மலை ஊராட்சிகளில் சாலை, பள்ளிகள் மற்றும் மாணவர் விடுதி வசதிகள்',
    ],
  },
  {
    id: 'villupuram',
    zone: 'North',
    nameEn: 'Villupuram',
    nameTa: 'விழுப்புரம்',
    focusEn: 'Vikravandi Heritage, Agro-Industries & Youth Opportunity',
    focusTa: 'விக்ரவாண்டி மாநாட்டு மண், வேளாண் தொழில்கள் மற்றும் இளைஞர் வளர்ச்சி',
    overviewEn:
      'Honouring the historic spirit of Villupuram with dedicated investment in sugarcane and paddy farmers, Gingee heritage conservation, coastal Marakkanam livelihoods, and new district colleges.',
    overviewTa:
      'விக்ரவாண்டி முதல் மாநில மாநாட்டின் வரலாற்று மண்ணான விழுப்புரத்தில் கரும்பு-நெல் விவசாயிகள் நலன், செஞ்சிக் கோட்டை பாதுகாப்பு, மரக்காணம் மீனவர் நலன் மற்றும் கல்லூரி விரிவாக்கம்.',
    prioritiesEn: [
      'Ensure prompt sugarcane payments and modernize cooperative sugar mills',
      'Protect Gingee Fort heritage and promote district eco-cultural tourism',
      'Support Marakkanam salt-pan workers and fisherfolk with clean drinking water',
    ],
    prioritiesTa: [
      'கரும்பு விவசாயிகளுக்கு நிலுவையின்றி பணம் வழங்கி கூட்டுறவு சர்க்கரை ஆலைகளை மேம்படுத்துதல்',
      'செஞ்சிக் கோட்டை வரலாற்றுப் பாதுகாப்பு மற்றும் மாவட்டப் பண்பாட்டுச் சுற்றுலா',
      'மரக்காணம் உப்பளத் தொழிலாளர்கள் மற்றும் மீனவர்களுக்குக் குடிநீர் & நலத்திட்டம்',
    ],
  },
  {
    id: 'kallakurichi',
    zone: 'North',
    nameEn: 'Kallakurichi',
    nameTa: 'கள்ளக்குறிச்சி',
    focusEn: 'Drug & Illicit Liquor Eradication, Kalvarayan Hills & Farming',
    focusTa: 'கள்ளச்சாராய ஒழிப்பு, கல்வராயன் மலை நலன் மற்றும் விவசாய வளர்ச்சி',
    overviewEn:
      'Making Kallakurichi a model of strict prohibition enforcement against illicit liquor, expanding education and healthcare in Kalvarayan Hills, and boosting maize, tapioca, and sugarcane farming.',
    overviewTa:
      'கள்ளச்சாராயம் மற்றும் போதைப்பொருளை வேரோடு ஒழித்து, கல்வராயன் மலைப்பகுதியில் கல்வி-மருத்துவம் விரிவுபடுத்தி, மக்காச்சோளம், மரவள்ளி மற்றும் கரும்பு விவசாயத்தை மேம்படுத்துதல்.',
    prioritiesEn: [
      'Zero-tolerance policing against illicit liquor networks plus family rehabilitation',
      'Establish starch/agro-processing units for tapioca and maize cultivators',
      'Build all-weather roads, mobile clinics, and higher secondary schools in Kalvarayan Hills',
    ],
    prioritiesTa: [
      'கள்ளச்சாராயக் கும்பல்கள் மீது கடும் நடவடிக்கை மற்றும் பாதிக்கப்பட்ட குடும்பங்களுக்கு மறுவாழ்வு',
      'மரவள்ளி மற்றும் மக்காச்சோள விவசாயிகளுக்கான மதிப்புக்கூட்டுத் தொழிற்சாலைகள்',
      'கல்வராயன் மலைக் கிராமங்களில் தரமான சாலைகள், மருத்துவம் மற்றும் மேல்நிலைப் பள்ளிகள்',
    ],
  },

  /* ===================== WEST / KONGU TAMIL NADU (9) ===================== */
  {
    id: 'coimbatore',
    zone: 'West',
    nameEn: 'Coimbatore',
    nameTa: 'கோயம்புத்தூர்',
    focusEn: 'MSME Engineering, Clean Noyyal & Western Ghats Protection',
    focusTa: 'சிறு-குறு பொறியியல் தொழில்கள், நொய்யல் மீட்பு மற்றும் மேற்குத் தொடர்ச்சி மலைப் பாதுகாப்பு',
    overviewEn:
      'Supporting Coimbatore’s pump, foundry, textile, and IT entrepreneurs with stable power tariffs and modern logistics while protecting Western Ghats elephant corridors and rejuvenating city lakes.',
    overviewTa:
      'கோவையின் பம்ப், வார்ப்படம், ஜவுளி மற்றும் IT தொழில்களுக்கு நியாயமான மின்சாரம் மற்றும் தளவாட வசதி வழங்குவதுடன், மேற்குத் தொடர்ச்சி மலை யானை வழித்தடங்களையும் குளங்களையும் பாதுகாத்தல்.',
    prioritiesEn: [
      'Fair electricity tariffs and raw-material banks for Coimbatore’s MSME foundries and engineering units',
      'Protect Western Ghats forests, human-wildlife corridors, and Noyyal river lakes',
      'Accelerate mass urban transit, airport connectivity, and tech-startup hubs',
    ],
    prioritiesTa: [
      'கோவை குறு-சிறு பொறியியல் & பம்ப் தொழில்களுக்கு நியாயமான மின்கட்டணம் & மூலப்பொருள் வங்கி',
      'மேற்குத் தொடர்ச்சி மலைக்காடுகள், யானை வழித்தடங்கள் மற்றும் நொய்யல் குளங்கள் பாதுகாப்பு',
      'நகரப் பொதுப் போக்குவரத்து, விமான நிலைய விரிவாக்கம் மற்றும் ஸ்டார்ட்-அப் மையங்கள்',
    ],
  },
  {
    id: 'tiruppur',
    zone: 'West',
    nameEn: 'Tiruppur',
    nameTa: 'திருப்பூர்',
    focusEn: 'Knitwear Export Support, Worker Welfare & Clean Rivers',
    focusTa: 'பின்னலாடை ஏற்றுமதி ஆதரவு, தொழிலாளர் நலன் மற்றும் தூய நொய்யல்',
    overviewEn:
      'Strengthening Tiruppur’s global knitwear hub with cotton price stability, green-energy subsidies, affordable housing for migrant and local workers, and zero-pollution protection for the Noyyal and Amaravathi.',
    overviewTa:
      'திருப்பூர் பின்னலாடைத் தொழிலுக்கு பருத்தி விலை நிலைத்தன்மை, பசுமை ஆற்றல் மானியம், தொழிலாளர்களுக்குக் குறைந்த வாடகை வீடுகள் மற்றும் நொய்யல்-அமராவதி ஆறுகள் பாதுகாப்பு.',
    prioritiesEn: [
      'Stabilize yarn prices and support small knitwear exporters with global compliance labs',
      'Build affordable worker hostels, crèches, and upgraded ESI hospitals in Tiruppur',
      'Protect Noyyal and Amaravathi waters through modernized zero-liquid-discharge plants',
    ],
    prioritiesTa: [
      'நூல் விலை நிலைத்தன்மை மற்றும் சிறு பின்னலாடை ஏற்றுமதியாளர்களுக்குத் தரப் பரிசோதனை மையம்',
      'தொழிலாளர்களுக்குப் பாதுகாப்பான விடுதிகள், குழந்தைகள் காப்பகம் மற்றும் ESI மருத்துவமனை',
      'நவீன சுத்திகரிப்பு நிலையங்கள் மூலம் நொய்யல் மற்றும் அமராவதி நதிகளைப் பாதுகாத்தல்',
    ],
  },
  {
    id: 'erode',
    zone: 'West',
    nameEn: 'Erode',
    nameTa: 'ஈரோடு',
    focusEn: 'Turmeric & Textile Hub, Bhavani River Care & Periyar Legacy',
    focusTa: 'மஞ்சள் & ஜவுளி வளர்ச்சி, பவானி ஆறு பாதுகாப்பு மற்றும் பெரியார் மண்',
    overviewEn:
      'Honouring Thanthai Periyar’s birthplace by establishing turmeric value-addition and export parks, protecting Lower Bhavani irrigation farmers, and supporting powerloom and handloom weavers.',
    overviewTa:
      'தந்தை பெரியார் பிறந்த ஈரோட்டில் மஞ்சள் மதிப்புக்கூட்டு மற்றும் ஏற்றுமதிப் பூங்கா அமைத்து, கீழ்பவானி பாசன விவசாயிகளையும் விசைத்தறி-கைத்தறி நெசவாளர்களையும் பாதுகாத்தல்.',
    prioritiesEn: [
      'Establish turmeric research, grading, and direct export hub with fair minimum prices',
      'Maintain Lower Bhavani Project canals and prevent dyeing-unit water pollution',
      'Upgrade schools, hospitals, and connectivity in Sathyamangalam and Bargur hills',
    ],
    prioritiesTa: [
      'மஞ்சள் ஆராய்ச்சி, தரப்பிரிப்பு மற்றும் நேரடி ஏற்றுமதி மையம் + நியாயமான குறைந்தபட்ச விலை',
      'கீழ்பவானி பாசனக் கால்வாய்கள் பாதுகாப்பு மற்றும் சாயக்கழிவு மாசுபாடு தடுப்பு',
      'சத்தியமங்கலம் மற்றும் பர்கூர் மலைப்பகுதிகளில் பள்ளிகள், மருத்துவம் & சாலை வசதி',
    ],
  },
  {
    id: 'salem',
    zone: 'West',
    nameEn: 'Salem',
    nameTa: 'சேலம்',
    focusEn: 'Mango & Sago Processing, Steel & Textiles, Yercaud Ecology',
    focusTa: 'மாம்பழம்-ஜவ்வரிசி தொழில், இரும்பு-ஜவுளி மற்றும் ஏற்காடு சூழல் பாதுகாப்பு',
    overviewEn:
      'Boosting Salem’s mango, sago (tapioca), handloom silk, and steel sectors with modern cold-chain and fair power tariffs while safeguarding Yercaud’s hill ecology and Mettur irrigation waters.',
    overviewTa:
      'சேலத்தின் மாம்பழம், ஜவ்வரிசி, கைத்தறிப் பட்டு மற்றும் இரும்புத் தொழில்களை நவீன குளிர்பதன வசதியோடு வலுப்படுத்தி, ஏற்காடு மலைச் சூழலையும் மேட்டூர் நீரையும் பாதுகாத்தல்.',
    prioritiesEn: [
      'Create mango pulp/export hubs and fair pricing support for tapioca-sago producers',
      'Protect Salem handloom and silver anklet artisans with credit and direct markets',
      'Strengthen Mettur surplus-water lift schemes to fill dry-region lakes across Salem',
    ],
    prioritiesTa: [
      'மாம்பழம் பதப்படுத்துதல் & ஏற்றுமதி மையம் மற்றும் ஜவ்வரிசி உற்பத்தியாளர்களுக்கு நியாய விலை',
      'சேலம் கைத்தறி நெசவாளர்கள் மற்றும் வெள்ளி கொலுசுத் தொழிலாளர்களுக்கு நேரடி சந்தை',
      'மேட்டூர் உபரி நீரை வறட்சிப் பகுதி ஏரிகளுக்குக் கொண்டு செல்லும் திட்டங்களை விரிவுபடுத்துதல்',
    ],
  },
  {
    id: 'namakkal',
    zone: 'West',
    nameEn: 'Namakkal',
    nameTa: 'நாமக்கல்',
    focusEn: 'Poultry & Logistics Hub, Kolli Hills Welfare & Water Security',
    focusTa: 'கோழிப்பண்ணை-போக்குவரத்து, கொல்லிமலை நலன் மற்றும் குடிநீர் பாதுகாப்பு',
    overviewEn:
      'Supporting Namakkal’s poultry farmers and lorry transport operators with fair feed logistics and highway rest amenities while protecting Kolli Hills medicinal biodiversity and tribal communities.',
    overviewTa:
      'நாமக்கல்லின் கோழிப்பண்ணை மற்றும் லாரித் தொழில் முனைவோருக்கு நியாயமான தீவன-போக்குவரத்து வசதிகளும், கொல்லிமலை மருத்துவத் தாவர வளம் மற்றும் பழங்குடி மக்களின் முன்னேற்றமும்.',
    prioritiesEn: [
      'Build modern truck terminals, driver healthcare clinics, and logistics parks',
      'Establish maize/poultry-feed stability support and cold-storage for egg exports',
      'Upgrade Kolli Hills roads, tribal schools, and spice/pepper marketing cooperatives',
    ],
    prioritiesTa: [
      'நவீன லாரி முனையங்கள், ஓட்டுநர் மருத்துவ முகாம்கள் மற்றும் சரக்குப் போக்குவரத்துப் பூங்கா',
      'கோழிப்பண்ணை தீவன விலை நிலைத்தன்மை மற்றும் முட்டை ஏற்றுமதி குளிர்பதன வசதி',
      'கொல்லிமலை சாலைகள், பழங்குடிப் பள்ளிகள் மற்றும் மிளகு-மசாலா கூட்டுறவு விற்பனை மையம்',
    ],
  },
  {
    id: 'dharmapuri',
    zone: 'West',
    nameEn: 'Dharmapuri',
    nameTa: 'தர்மபுரி',
    focusEn: 'Cauvery Surplus Water, Horticulture & Local Industry Jobs',
    focusTa: 'காவிரி உபரி நீர், தோட்டக்கலை மற்றும் உள்ளூர் தொழில் வேலைவாய்ப்பு',
    overviewEn:
      'Ending chronic irrigation shortages in Dharmapuri by channelling Cauvery surplus waters into district lakes, expanding mango and millet processing, and bringing manufacturing jobs so youth need not migrate.',
    overviewTa:
      'காவிரி உபரி நீரை மாவட்ட ஏரிகளில் நிரப்பி வறட்சியைப் போக்குதல், மாம்பழம்-சிறுதானியத் தொழிற்சாலைகள் மற்றும் உள்ளூர் வேலைவாய்ப்பு உருவாக்கி இளைஞர் இடப்பெயர்வைத் தடுத்தல்.',
    prioritiesEn: [
      'Accelerate Cauvery surplus water schemes to recharge Pennagaram, Palacode, and Harur lakes',
      'Build mango, tomato, and ragi processing parks with direct farmer procurement',
      'Expand SIPCOT manufacturing and polytechnic skill centres for district youth',
    ],
    prioritiesTa: [
      'பென்னாகரம், பாலக்கோடு, அரூர் ஏரிகளை நிரப்ப காவிரி உபரி நீர்த் திட்டங்களை விரைவுபடுத்துதல்',
      'மாம்பழம், தக்காளி, கேழ்வரகு மதிப்புக்கூட்டுப் பூங்காக்கள் மற்றும் நேரடிக் கொள்முதல்',
      'மாவட்ட இளைஞர்கள் சொந்த ஊரில் வேலை பெற தொழிற்பேட்டை & பாலிடெக்னிக் விரிவாக்கம்',
    ],
  },
  {
    id: 'krishnagiri',
    zone: 'West',
    nameEn: 'Krishnagiri',
    nameTa: 'கிருஷ்ணகிரி',
    focusEn: 'Hosur EV & Tech Corridor, Mango Farmers & Border Transit',
    focusTa: 'ஓசூர் மின்சார வாகன-IT வளர்ச்சி, மாம்பழ விவசாயிகள் மற்றும் சாலைப் போக்குவரத்து',
    overviewEn:
      'Growing Hosur’s electronics, EV, and software corridor with proper urban housing and transport while giving Krishnagiri’s mango, flower, and vegetable growers cold storage and export wings.',
    overviewTa:
      'ஓசூரின் மின்சார வாகனம், மின்னணு மற்றும் IT வளர்ச்சிக்கு ஏற்ற நகரக் கட்டமைப்பை உருவாக்கி, கிருஷ்ணகிரி மாம்பழம், மலர் மற்றும் காய்கறி விவசாயிகளுக்கு ஏற்றுமதி வசதி.',
    prioritiesEn: [
      'Upgrade Hosur urban infrastructure, hospitals, and public transport connectivity',
      'Support mango and floriculture farmers with cold-chains and fair pulp-factory pricing',
      'Strengthen Tamil Nadu-Karnataka border water management and local skill colleges',
    ],
    prioritiesTa: [
      'ஓசூர் நகரச் சாலைகள், அரசு மருத்துவமனை மற்றும் பொதுப் போக்குவரத்தை நவீனமயமாக்குதல்',
      'மாம்பழம் மற்றும் மலர் விவசாயிகளுக்குக் குளிர்பதனக் கிடங்கு & நியாயமான கொள்முதல் விலை',
      'எல்லைப் பகுதி நீர் மேலாண்மை மற்றும் உள்ளூர் இளைஞர்களுக்கான திறன் கல்லூரிகள்',
    ],
  },
  {
    id: 'nilgiris',
    zone: 'West',
    nameEn: 'The Nilgiris',
    nameTa: 'நீலகிரி',
    focusEn: 'Small Tea Growers, Landslide Safety & Eco-Preservation',
    focusTa: 'சிறு தேயிலை விவசாயிகள், நிலச்சரிவு தடுப்பு மற்றும் மலைச் சூழல் பாதுகாப்பு',
    overviewEn:
      'Guaranteeing fair minimum green-leaf prices for small tea growers, protecting fragile Shola forests from unscientific construction, and strengthening hill healthcare and tribal welfare.',
    overviewTa:
      'சிறு தேயிலை விவசாயிகளுக்கு நியாயமான பசுந்தேயிலை விலையை உறுதி செய்து, சோலைக் காடுகளைப் பாதுகாத்து, மலைப்பகுதி மருத்துவம் மற்றும் பழங்குடி மக்களின் வாழ்வாதாரத்தை மேம்படுத்துதல்.',
    prioritiesEn: [
      'Ensure fair remunerative green tea-leaf pricing and revitalize INDCO cooperative factories',
      'Strengthen landslide early-warning systems, slope stabilization, and sustainable tourism',
      'Upgrade specialized medical care and tribal education across Ooty, Coonoor, and Gudalur',
    ],
    prioritiesTa: [
      'பசுந்தேயிலைக்கு நியாயமான குறைந்தபட்ச விலை மற்றும் இண்ட்கோ கூட்டுறவு ஆலைகள் மேம்பாடு',
      'நிலச்சரிவு முன்னெச்சரிக்கை அமைப்பு, மண் பாதுகாப்பு மற்றும் சூழல் நட்பு சுற்றுலா',
      'ஊட்டி, குன்னூர், கூடலூர் பகுதிகளில் சிறப்பு மருத்துவ வசதி மற்றும் பழங்குடிக் கல்வி',
    ],
  },
  {
    id: 'karur',
    zone: 'West',
    nameEn: 'Karur',
    nameTa: 'கரூர்',
    focusEn: 'Home Textiles Export, Amaravathi River Care & MSME Stability',
    focusTa: 'வீட்டு உபயோக ஜவுளி ஏற்றுமதி, அமராவதி பாதுகாப்பு மற்றும் சிறு தொழில் வளர்ச்சி',
    overviewEn:
      'Supporting Karur’s globally respected home-textiles, bus-body building, and mosquito-net industries with modern common effluent treatment, export logistics, and Amaravathi basin irrigation.',
    overviewTa:
      'கரூரின் உலகப் புகழ்பெற்ற வீட்டு உபயோக ஜவுளி மற்றும் பேருந்து கூண்டு கட்டும் தொழில்களுக்கு ஏற்றுமதி ஆதரவு வழங்குவதுடன், அமராவதி ஆற்றுப் பாசனத்தை வலுப்படுத்துதல்.',
    prioritiesEn: [
      'Provide export credit, yarn price stability, and solar subsidies for Karur textile MSMEs',
      'Protect Amaravathi and Cauvery riverbanks against illegal sand mining and pollution',
      'Support drumstick, banana, and betel-leaf farmers with cold-storage facilities',
    ],
    prioritiesTa: [
      'கரூர் ஜவுளி சிறு தொழில்களுக்கு ஏற்றுமதி கடன், நூல் விலை கட்டுப்பாடு & சூரிய மின் மானியம்',
      'அமராவதி மற்றும் காவிரி ஆறுகளை சட்டவிரோத மணல் கொள்ளை & மாசிலிருந்து பாதுகாத்தல்',
      'முருங்கை, வாழை, வெற்றிலை விவசாயிகளுக்குக் குளிர்பதனக் கிடங்கு மற்றும் நேரடி சந்தை',
    ],
  },

  /* ===================== CENTRAL & DELTA TAMIL NADU (9) ===================== */
  {
    id: 'tiruchirappalli',
    zone: 'Central',
    nameEn: 'Tiruchirappalli',
    nameTa: 'திருச்சிராப்பள்ளி',
    focusEn: 'Central State Hub, BHEL-MSME Ecosystem & Cauvery Care',
    focusTa: 'தமிழக மைய நகரம், பொறியியல் சிறு தொழில்கள் மற்றும் காவிரிப் பாதுகாப்பு',
    overviewEn:
      'Positioning centrally located Trichy as a balanced IT, aerospace-fabrication, education, and agri-logistics gateway while keeping the Cauvery and Kollidam rivers clean and well-maintained.',
    overviewTa:
      'தமிழ்நாட்டின் மைய நகரமான திருச்சியை IT, பொறியியல் உற்பத்தி, கல்வி மற்றும் வேளாண் தளவாட மையமாக வளர்த்து, காவிரி மற்றும் கொள்ளிடம் ஆறுகளைத் தூய்மையாகப் பாதுகாத்தல்.',
    prioritiesEn: [
      'Expand Trichy IT parks, fabrication MSMEs, and airport cargo facilities',
      'Protect Cauvery & Kollidam channels, Kallanai heritage, and banana/paddy farms',
      'Upgrade urban transit, outer ring connectivity, and public medical facilities',
    ],
    prioritiesTa: [
      'திருச்சி IT பூங்காக்கள், பொறியியல் சிறு தொழில்கள் மற்றும் விமான சரக்கு வசதி விரிவாக்கம்',
      'காவிரி-கொள்ளிடம் கால்வாய்கள், கல்லணைப் பாதுகாப்பு மற்றும் வாழை-நெல் விவசாய ஆதரவு',
      'நகரப் போக்குவரத்து, வெளிவட்டச் சாலை மற்றும் அரசு மருத்துவமனைகள் மேம்பாடு',
    ],
  },
  {
    id: 'thanjavur',
    zone: 'Central',
    nameEn: 'Thanjavur',
    nameTa: 'தஞ்சாவூர்',
    focusEn: 'Rice Bowl Protection, Direct Paddy Procurement & Heritage Arts',
    focusTa: 'நெற்களஞ்சியப் பாதுகாப்பு, நேரடி நெல் கொள்முதல் மற்றும் கலைப் பாரம்பரியம்',
    overviewEn:
      'Protecting Tamil Nadu’s rice bowl with moisture-safe covered paddy procurement centres, timely Cauvery desilting, coconut processing hubs, and global patronage for Thanjavur arts and music.',
    overviewTa:
      'தமிழ்நாட்டின் நெற்களஞ்சியமான தஞ்சாவூரில் மழையில் நெல் நனையாத மூடிய கொள்முதல் நிலையங்கள், காவிரித் தூர்வாரல், தென்னை மதிப்புக்கூட்டு மற்றும் தஞ்சாவூர் கலைகள் பாதுகாப்பு.',
    prioritiesEn: [
      'Build permanent roofed Direct Procurement Centres (DPCs) with digital weighing & instant payment',
      'Desilt Grand Anicut canals before every Kuruvai and Samba season transparently',
      'Support Thanjavur painting, veena, bronze, and folk artists with dedicated heritage markets',
    ],
    prioritiesTa: [
      'மழையில் நெல் வீணாகாத நிரந்தர மூடிய நேரடி நெல் கொள்முதல் நிலையங்கள் & உடனடி பணம்',
      'குறுவை மற்றும் சம்பா சாகுபடிக்கு முன் கல்லணைக் கால்வாய்களை முழுமையாகத் தூர்வாருதல்',
      'தஞ்சாவூர் ஓவியம், வீணை, வெண்கலச் சிற்பம் மற்றும் இசைக் கலைஞர்களுக்கு சிறப்பு சந்தை',
    ],
  },
  {
    id: 'tiruvarur',
    zone: 'Central',
    nameEn: 'Tiruvarur',
    nameTa: 'திருவாரூர்',
    focusEn: 'Tail-End Delta Irrigation, Drainage & Crop Security',
    focusTa: 'கடைமடைப் பாசன நீர், வடிகால் சீரமைப்பு மற்றும் பயிர்ப் பாதுகாப்பு',
    overviewEn:
      'Guaranteeing tail-end Cauvery water reaches every village in Tiruvarur on time, preventing monsoon waterlogging through clean drainage rivers, and adding rice-mill and food-processing jobs.',
    overviewTa:
      'திருவாரூரின் கடைமடைக் கிராமங்கள் அனைத்திற்கும் காவிரி நீர் தாமதமின்றிச் சென்றடைவதை உறுதி செய்து, மழைநீர் தேங்காத வடிகால் சீரமைப்பு மற்றும் வேளாண் வேலைவாய்ப்பு உருவாக்குதல்.',
    prioritiesEn: [
      'Ensure scheduled tail-end canal desilting and sluice repairs across Tiruvarur delta',
      'Build elevated paddy storage godowns and swift crop-insurance payouts',
      'Create agri-food processing parks and skill colleges for delta youth',
    ],
    prioritiesTa: [
      'கடைமடைக் கால்வாய்கள் தூர்வாரல் மற்றும் மதகுகள் பழுது நீக்கம் குறித்த காலத்தில் செய்தல்',
      'மேடான நெல் சேமிப்புக் கிடங்குகள் மற்றும் விரைவான பயிர்க் காப்பீட்டு இழப்பீடு',
      'டெல்டா இளைஞர்களுக்காக வேளாண் உணவுப் பதப்படுத்தும் பூங்கா மற்றும் திறன் கல்லூரிகள்',
    ],
  },
  {
    id: 'nagapattinam',
    zone: 'Central',
    nameEn: 'Nagapattinam',
    nameTa: 'நாகப்பட்டினம்',
    focusEn: 'Coastal Fishermen Safety, Delta Farming & Cyclone Resilience',
    focusTa: 'கடலோர மீனவர் பாதுகாப்பு, டெல்டா விவசாயம் மற்றும் புயல் பாதுகாப்பு',
    overviewEn:
      'Standing firmly with Nagapattinam’s fishermen and tail-end farmers by modernizing fishing harbours, preventing seawater intrusion into fertile delta lands, and strengthening cyclone shelters.',
    overviewTa:
      'நாகப்பட்டினம் மீனவர்களுக்கும் கடைமடை விவசாயிகளுக்கும் உறுதுணையாக நின்று, மீன்பிடித் துறைமுகங்களை மேம்படுத்தி, விளைநிலங்களில் கடல்நீர் உட்புகுதலைத் தடுத்து, புயல் பாதுகாப்பு மையங்களை வலுப்படுத்துதல்.',
    prioritiesEn: [
      'Upgrade Nagapattinam and Vedaranyam fishing harbours, ice plants, and sea-rescue comms',
      'Build coastal regulator bunds to stop saltwater intrusion into delta paddy fields',
      'Support Velankanni & Nagore civic tourism with clean public amenities',
    ],
    prioritiesTa: [
      'நாகப்பட்டினம், வேதாரண்யம் மீன்பிடித் துறைமுகங்கள், ஐஸ் ஆலைகள் & கடல் பாதுகாப்புக் கருவிகள்',
      'டெல்டா விளைநிலங்களில் கடல்நீர் உட்புகுதலைத் தடுக்கக் கடலோரத் தடுப்பு அமைப்புகள்',
      'வேளாங்கண்ணி மற்றும் நாகூர் ஆன்மீகச் சுற்றுலாப் பகுதிகளில் தூய பொது வசதிகள்',
    ],
  },
  {
    id: 'mayiladuthurai',
    zone: 'Central',
    nameEn: 'Mayiladuthurai',
    nameTa: 'மயிலாடுதுறை',
    focusEn: 'Cauvery Tail-End Water, Coastal Welfare & District Infrastructure',
    focusTa: 'காவிரி கடைமடை நீர், கடலோர நலன் மற்றும் புதிய மாவட்டக் கட்டமைப்பு',
    overviewEn:
      'Completing full district-level medical, educational, and transport infrastructure in Mayiladuthurai while protecting tail-end paddy fields and Poompuhar’s ancient coastal heritage.',
    overviewTa:
      'மயிலாடுதுறை மாவட்டத்திற்கான முழு மருத்துவ, கல்வி மற்றும் போக்குவரத்துக் கட்டமைப்புகளை நிறைவு செய்து, கடைமடை விவசாயத்தையும் பூம்புகார் வரலாற்று மரபையும் பாதுகாத்தல்.',
    prioritiesEn: [
      'Establish full-fledged government medical college, district libraries, and bus hubs',
      'Desilt Cauvery tail-end branches and strengthen Poompuhar-Tranquebar coastal harbours',
      'Preserve Poompuhar and Tharangambadi archaeological and maritime heritage',
    ],
    prioritiesTa: [
      'மாவட்ட அரசு மருத்துவக் கல்லூரி, மைய நூலகம் மற்றும் நவீன பேருந்து நிலையம் அமைத்தல்',
      'காவிரி கடைமடைக் கிளை வாய்க்கால்கள் தூர்வாரல் & பூம்புகார்-தரங்கம்பாடி மீனவர் துறைமுகம்',
      'பூம்புகார் மற்றும் தரங்கம்பாடி தொல்லியல்-கடல்சார் வரலாற்றுப் பாரம்பரியத்தைப் பாதுகாத்தல்',
    ],
  },
  {
    id: 'cuddalore',
    zone: 'Central',
    nameEn: 'Cuddalore',
    nameTa: 'கடலூர்',
    focusEn: 'Anjalai Ammal Legacy, Cashew & Jackfruit Hubs, Flood Safety',
    focusTa: 'அஞ்சலை அம்மாள் மண், முந்திரி-பலா தொழில் மற்றும் வெள்ளப் பாதுகாப்பு',
    overviewEn:
      'Honouring freedom fighter Anjalai Ammal’s home district by building cashew and Panruti jackfruit export hubs, protecting coastal fishermen, enforcing clean industrial standards, and restoring Veeranam irrigation.',
    overviewTa:
      'தியாகி அஞ்சலை அம்மாள் பிறந்த கடலூரில் பண்ருட்டி முந்திரி-பலா ஏற்றுமதி மையங்கள், மீனவர் பாதுகாப்பு, தொழிற்சாலை மாசு கட்டுப்பாடு மற்றும் வீராணம் பாசன மீட்பு.',
    prioritiesEn: [
      'Set up Panruti cashew & jackfruit value-addition parks and fair procurement',
      'Ensure strict pollution monitoring and local job priority in SIPCOT & NLC regions',
      'Protect Pichavaram mangroves and build flood-proof drainage for Pennaiyar-Gadilam rivers',
    ],
    prioritiesTa: [
      'பண்ருட்டி முந்திரி மற்றும் பலாப்பழ மதிப்புக்கூட்டுப் பூங்காக்கள் மற்றும் நேரடிக் கொள்முதல்',
      'சிப்காட் மற்றும் NLC பகுதிகளில் சுற்றுச்சூழல் பாதுகாப்பு & உள்ளூர் இளைஞர்களுக்கு முன்னுரிமை',
      'பிச்சாவரம் அலையாத்திக் காடுகள் பாதுகாப்பு மற்றும் பெண்ணையாறு-கெடிலம் வெள்ளத் தடுப்பு',
    ],
  },
  {
    id: 'pudukkottai',
    zone: 'Central',
    nameEn: 'Pudukkottai',
    nameTa: 'புதுக்கோட்டை',
    focusEn: 'Tank Irrigation Revival, Coastal Welfare & Youth Education',
    focusTa: 'குளங்கள் பாசன மீட்பு, கடலோர மீனவர் நலன் மற்றும் இளைஞர் கல்வி',
    overviewEn:
      'Reviving Pudukkottai’s thousands of traditional irrigation tanks (kanmais), safeguarding Jegathapattinam and Kottaipattinam fisherfolk, and expanding local colleges and agri-industries.',
    overviewTa:
      'புதுக்கோட்டையின் ஆயிரக்கணக்கான பாரம்பரியக் கண்மாய்களைத் தூர்வாரி விவசாயத்தைக் காப்பதுடன், ஜெகதாப்பட்டினம்-கோட்டைப்பட்டினம் மீனவர் நலன் மற்றும் உள்ளூர் தொழில் வாய்ப்புகள்.',
    prioritiesEn: [
      'Restore dryland kanmais and accelerate Cauvery-Vaigai-Gundar linking benefits',
      'Protect Palk Bay fishermen from Kottaipattinam & Jegathapattinam with safe harbour upgrades',
      'Promote Sithannavasal heritage tourism and local youth skill hubs',
    ],
    prioritiesTa: [
      'வறட்சிப் பகுதி கண்மாய்கள் தூர்வாரல் மற்றும் காவிரி-வைகை-குண்டாறு இணைப்புப் பலன்கள்',
      'கோட்டைப்பட்டினம், ஜெகதாப்பட்டினம் மீனவர் பாதுகாப்பு மற்றும் துறைமுக மேம்பாடு',
      'சித்தன்னவாசல் வரலாற்றுச் சுற்றுலா மற்றும் மாவட்ட இளைஞர் திறன் பயிற்சி மையங்கள்',
    ],
  },
  {
    id: 'ariyalur',
    zone: 'Central',
    nameEn: 'Ariyalur',
    nameTa: 'அரியலூர்',
    focusEn: 'Clean Mining Accountability, Cashew Farmers & Chola Heritage',
    focusTa: 'சுரங்கப் பொறுப்புணர்வு, முந்திரி விவசாயிகள் மற்றும் சோழர் வரலாறு',
    overviewEn:
      'Ensuring cement and limestone mining zones return clean air, safe roads, and local jobs to Ariyalur residents while supporting Jayankondam cashew farmers and Gangaikonda Cholapuram heritage.',
    overviewTa:
      'சுண்ணாம்பு மற்றும் சிமெண்ட் சுரங்கப் பகுதிகளில் தூய காற்று, பாதுகாப்பான சாலை மற்றும் உள்ளூர் வேலைவாய்ப்பை உறுதி செய்து, ஜெயங்கொண்டம் முந்திரி விவசாயிகளையும் கங்கைகொண்ட சோழபுரத்தையும் பாதுகாத்தல்.',
    prioritiesEn: [
      'Enforce strict dust-pollution control and CSR health/school investments in mining belts',
      'Create cashew processing hubs and reliable irrigation in Jayankondam & Sendurai',
      'Develop Gangaikonda Cholapuram & fossil museum as world-class heritage destinations',
    ],
    prioritiesTa: [
      'சுரங்கப் பகுதிகளில் தூசு மாசு கட்டுப்பாடு மற்றும் உள்ளூர் மருத்துவ-பள்ளி முதலீடுகள்',
      'ஜெயங்கொண்டம், செந்துறை முந்திரி விவசாயிகளுக்கான மதிப்புக்கூட்டு & பாசன வசதி',
      'கங்கைகொண்ட சோழபுரம் மற்றும் தொல்லுயிர் அருங்காட்சியகத்தை உலகத் தரத்தில் மேம்படுத்துதல்',
    ],
  },
  {
    id: 'perambalur',
    zone: 'Central',
    nameEn: 'Perambalur',
    nameTa: 'பெரம்பலூர்',
    focusEn: 'Small Onion & Maize Cold Storage, Water & Industrial Jobs',
    focusTa: 'சின்ன வெங்காயம்-மக்காச்சோளம் குளிர்பதனக் கிடங்கு, நீர் மற்றும் தொழில் வேலைவாய்ப்பு',
    overviewEn:
      'Protecting Tamil Nadu’s top small-onion and maize district from price crashes through modern storage facilities while expanding clean manufacturing and higher education in Perambalur.',
    overviewTa:
      'தமிழ்நாட்டின் முதன்மை சின்ன வெங்காயம் மற்றும் மக்காச்சோள மாவட்டமான பெரம்பலூரில் விலை வீழ்ச்சியைத் தடுக்கக் குளிர்பதனக் கிடங்குகள் மற்றும் புதிய தொழில் வேலைவாய்ப்புகள்.',
    prioritiesEn: [
      'Build large-scale small-onion & maize storage godowns with fair minimum prices',
      'Expand water-harvesting check-dams across Veppanthattai and Alathur blocks',
      'Attract clean non-polluting manufacturing & agro-industries for district graduates',
    ],
    prioritiesTa: [
      'சின்ன வெங்காயம் மற்றும் மக்காச்சோளத்திற்குப் பெரிய சேமிப்புக் கிடங்குகள் & நியாய விலை',
      'வேப்பந்தட்டை, ஆலத்தூர் வட்டங்களில் தடுப்பணைகள் மற்றும் மழைநீர் சேமிப்புத் திட்டங்கள்',
      'மாவட்ட பட்டதாரிகளுக்காக மாசில்லாத உற்பத்தி மற்றும் வேளாண் தொழிற்சாலைகள்',
    ],
  },

  /* ===================== SOUTH TAMIL NADU (10) ===================== */
  {
    id: 'madurai',
    zone: 'South',
    nameEn: 'Madurai',
    nameTa: 'மதுரை',
    focusEn: 'Southern IT & Education Capital, Vaigai Revival & Jasmine/Sungudi',
    focusTa: 'தென் தமிழக IT & கல்வி மையம், வைகை மீட்பு மற்றும் மல்லி-சுங்குடி வளர்ச்சி',
    overviewEn:
      'Building Madurai into a thriving Southern Tamil Nadu IT, medical, and cultural hub while restoring the Vaigai river, protecting Keezhadi heritage corridors, and uplifting jasmine farmers and Sungudi weavers.',
    overviewTa:
      'மதுரையை தென் தமிழ்நாட்டின் IT, மருத்துவம் மற்றும் பண்பாட்டுத் தலைமையிடமாக வளர்த்து, வைகை ஆற்றை மீட்டெடுத்து, மதுரை மல்லி விவசாயிகள் மற்றும் சுங்குடி நெசவாளர்களை உயர்த்துதல்.',
    prioritiesEn: [
      'Expand IT/software parks, AIIMS-linked health ecosystem, and international airport flights',
      'Rejuvenate Vaigai river with zero sewage discharge and restore historic kanmais',
      'Support Madurai jasmine growers with cold-export hubs and GI-protected Sungudi weavers',
    ],
    prioritiesTa: [
      'மதுரை IT பூங்காக்கள், எய்ம்ஸ் மருத்துவக் கட்டமைப்பு மற்றும் சர்வதேச விமான சேவை விரிவாக்கம்',
      'வைகை ஆற்றில் கழிவுநீர் கலப்பைத் தடுத்துப் பாரம்பரியக் கண்மாய்களை மீட்டெடுத்தல்',
      'மதுரை மல்லி விவசாயிகளுக்கு ஏற்றுமதிக் குளிர்பதன மையம் & சுங்குடி நெசவாளர் ஆதரவு',
    ],
  },
  {
    id: 'dindigul',
    zone: 'South',
    nameEn: 'Dindigul',
    nameTa: 'திண்டுக்கல்',
    focusEn: 'Lock & Agro-Industries, Kodaikanal Ecology & Oddanchatram Market',
    focusTa: 'பூட்டு-வேளாண் தொழில்கள், கொடைக்கானல் சூழல் மற்றும் ஒட்டன்சத்திரம் சந்தை',
    overviewEn:
      'Modernizing Oddanchatram’s vital vegetable market with cold chains, revitalizing GI-tagged Dindigul lock artisans, and protecting Kodaikanal’s delicate mountain ecosystem and hill farmers.',
    overviewTa:
      'ஒட்டன்சத்திரம் காய்கறிச் சந்தையை நவீன குளிர்பதன வசதியோடு மேம்படுத்தி, திண்டுக்கல் பூட்டுத் தொழிலாளர்களைக் காத்து, கொடைக்கானல் மலைச்சூழல் மற்றும் விவசாயிகளைப் பாதுகாத்தல்.',
    prioritiesEn: [
      'Upgrade Oddanchatram & Nilakottai vegetable/flower markets with cold-storage & fair auctions',
      'Support GI-tagged Dindigul lock makers and Sirumalai hill banana cultivators',
      'Ensure scientific eco-conservation and hill healthcare across Kodaikanal villages',
    ],
    prioritiesTa: [
      'ஒட்டன்சத்திரம், நிலக்கோட்டை காய்கறி-மலர் சந்தைகளில் குளிர்பதனக் கிடங்கு & நேர்மையான ஏலம்',
      'திண்டுக்கல் பூட்டுத் தொழிலாளர்கள் மற்றும் சிறுமலை வாழை விவசாயிகளுக்கு நேரடி ஆதரவு',
      'கொடைக்கானல் மலைக் கிராமங்களில் சூழல் பாதுகாப்பு மற்றும் சிறப்பு மருத்துவ வசதி',
    ],
  },
  {
    id: 'theni',
    zone: 'South',
    nameEn: 'Theni',
    nameTa: 'தேனி',
    focusEn: 'Mullaperiyar Water Rights, Cardamom & Grape Farmers',
    focusTa: 'முல்லைப் பெரியாறு நீர் உரிமை, ஏலக்காய்-திராட்சை விவசாயிகள் நலன்',
    overviewEn:
      'Firmly defending Tamil Nadu’s Mullaperiyar water rights for five southern districts while creating spice, grape, and banana value-addition centres across Cumbum, Bodinayakanur, and Periyakulam.',
    overviewTa:
      'தென் மாவட்டங்களின் உயிர்நாடியான முல்லைப் பெரியாறு நீர் உரிமையை உறுதியாகப் பாதுகாத்து, கம்பம், போடிநாயக்கனூர், பெரியகுளம் ஏலக்காய், திராட்சை மற்றும் வாழை விவசாயிகளுக்கு மதிப்புக்கூட்டு மையங்கள்.',
    prioritiesEn: [
      'Protect Mullaperiyar dam water storage rights through vigilant legal and engineering action',
      'Establish cardamom, grape, and mango processing & export centres in Cumbum-Bodi valley',
      'Improve rail connectivity, district healthcare, and eco-tourism around Megamalai',
    ],
    prioritiesTa: [
      'முல்லைப் பெரியாறு அணை நீர் உரிமையை வலுவான சட்ட & பொறியியல் நடவடிக்கையால் பாதுகாத்தல்',
      'கம்பம்-போடி பள்ளத்தாக்கில் ஏலக்காய், திராட்சை, மாம்பழம் ஏற்றுமதி & பதப்படுத்தும் மையம்',
      'இரயில் போக்குவரத்து விரிவாக்கம், மருத்துவம் மற்றும் மேகமலை சூழல் சுற்றுலா மேம்பாடு',
    ],
  },
  {
    id: 'virudhunagar',
    zone: 'South',
    nameEn: 'Virudhunagar',
    nameTa: 'விருதுநகர்',
    focusEn: 'Kamarajar’s Birthplace, Sivakasi Worker Safety & Textile Park',
    focusTa: 'காமராஜர் பிறந்த மண், சிவகாசி தொழிலாளர் பாதுகாப்பு மற்றும் ஜவுளிப் பூங்கா',
    overviewEn:
      'Honouring Perunthalaivar Kamarajar’s birthplace with world-class safety standards, insurance, and alternative green jobs for Sivakasi fireworks and printing workers alongside dryland agriculture support.',
    overviewTa:
      'பெருந்தலைவர் காமராஜர் பிறந்த விருதுநகரில் சிவகாசி பட்டாசு மற்றும் அச்சுத் தொழிலாளர்களுக்கு முழுமையான பாதுகாப்பு, காப்பீடு மற்றும் மாற்றுப் பசுமை வேலைவாய்ப்புகளை உருவாக்குதல்.',
    prioritiesEn: [
      'Enforce zero-accident safety audits, insurance, and medical care for Sivakasi workers',
      'Accelerate textile park & clean printing/packaging export opportunities for youth',
      'Support Rajapalayam cotton/textile workers and Sattur-Aruppukottai dryland farmers',
    ],
    prioritiesTa: [
      'சிவகாசி பட்டாசுத் தொழிலாளர்களுக்கு விபத்தில்லா பாதுகாப்புத் தணிக்கை, காப்பீடு & மருத்துவம்',
      'இளைஞர்களுக்காக ஜவுளிப் பூங்கா மற்றும் நவீன அச்சு-பேக்கேஜிங் ஏற்றுமதி வேலைவாய்ப்பு',
      'இராஜபாளையம் ஜவுளித் தொழிலாளர்கள் மற்றும் சாத்தூர்-அருப்புக்கோட்டை விவசாயிகளுக்கு ஆதரவு',
    ],
  },
  {
    id: 'sivaganga',
    zone: 'South',
    nameEn: 'Sivaganga',
    nameTa: 'சிவகங்கை',
    focusEn: 'Velu Nachiyar & Keezhadi Heritage, Kanmai Revival & Jobs',
    focusTa: 'வேலு நாச்சியார் & கீழடிப் பாரம்பரியம், கண்மாய் மீட்பு மற்றும் வேலைவாய்ப்பு',
    overviewEn:
      'Celebrating Rani Velu Nachiyar’s land and Keezhadi’s ancient Tamil civilization while restoring rain-fed irrigation kanmais and bringing clean rural industries and colleges across Karaikudi and Sivaganga.',
    overviewTa:
      'ராணி வேலு நாச்சியாரின் வீர மண்ணும் கீழடி நாகரிகத் தொட்டிலுமான சிவகங்கையில் கண்மாய்களைத் தூர்வாரி விவசாயத்தைக் காத்து, காரைக்குடி மற்றும் சிவகங்கையில் புதிய வேலைவாய்ப்புகளை உருவாக்குதல்.',
    prioritiesEn: [
      'Expand Keezhadi archaeological research, public heritage campus, and Chettinad craft tourism',
      'Desilt rain-fed kanmais and improve drinking water across Manamadurai, Devakottai, and Ilayangudi',
      'Support Karaikudi Athangudi tile artisans, pottery workers, and youth tech parks',
    ],
    prioritiesTa: [
      'கீழடி தொல்லியல் ஆய்வு விரிவாக்கம் மற்றும் செட்டிநாடு பண்பாட்டுக் கலைச் சுற்றுலா',
      'மானாமதுரை, தேவகோட்டை, இளையான்குடி கண்மாய்கள் தூர்வாரல் மற்றும் குடிநீர் திட்டம்',
      'ஆத்தங்குடி டைல்ஸ், மண்பாண்டக் கலைஞர்கள் ஆதரவு மற்றும் காரைக்குடி இளைஞர் தொழில் பூங்கா',
    ],
  },
  {
    id: 'ramanathapuram',
    zone: 'South',
    nameEn: 'Ramanathapuram',
    nameTa: 'இராமநாதபுரம்',
    focusEn: 'Fishermen Protection, Drinking Water & Dryland Chilli Farming',
    focusTa: 'மீனவர் பாதுகாப்பு, நிரந்தரக் குடிநீர் மற்றும் மிளகாய் விவசாயிகள் நலன்',
    overviewEn:
      'Ensuring lasting sea safety for Rameswaram and Mandapam fishermen, solving chronic drinking water shortages with clean desalination and Cauvery pipelines, and supporting GI-tagged Ramnad Mundu chilli growers.',
    overviewTa:
      'இராமேஸ்வரம் மற்றும் மண்டபம் மீனவர்களுக்கு நிரந்தரக் கடல் பாதுகாப்பு, குடிநீர்ப் பிரச்சினைக்குத் தீர்வு மற்றும் புவிசார் குறியீடு பெற்ற இராமநாதபுரம் குண்டு மிளகாய் விவசாயிகளுக்கு நேரடி சந்தை.',
    prioritiesEn: [
      'Strong legal-diplomatic protection, boat insurance, and cold chains for Rameswaram fishermen',
      'Ensure reliable drinking water across every panchayat and revive traditional ooranies',
      'Create Ramnad Mundu chilli grading/export park and clean pilgrimage facilities in Rameswaram',
    ],
    prioritiesTa: [
      'இராமேஸ்வரம் மீனவர்களுக்கு நிரந்தரக் கடல் பாதுகாப்பு, படகு காப்பீடு & குளிர்பதன வசதி',
      'அனைத்து ஊராட்சிகளுக்கும் தடையில்லா குடிநீர் மற்றும் பாரம்பரிய ஊரணிகள் மீட்பு',
      'இராமநாதபுரம் குண்டு மிளகாய் ஏற்றுமதிப் பூங்கா மற்றும் இராமேஸ்வரம் பக்தர்கள் வசதி',
    ],
  },
  {
    id: 'tirunelveli',
    zone: 'South',
    nameEn: 'Tirunelveli',
    nameTa: 'திருநெல்வேலி',
    focusEn: 'Thamirabarani River Care, IT/Green Energy & Social Harmony',
    focusTa: 'தாமிரபரணிப் பாதுகாப்பு, IT-பசுமை ஆற்றல் மற்றும் சமூக நல்லிணக்கம்',
    overviewEn:
      'Keeping Tamil Nadu’s only perennial river Thamirabarani pure and flowing, strengthening social harmony in schools and colleges, and building solar, wind, and software jobs across Tirunelveli.',
    overviewTa:
      'தமிழ்நாட்டின் வற்றாத ஜீவநதியான தாமிரபரணியைத் தூய்மையாகப் பாதுகாத்து, பள்ளிகள்-கல்லூரிகளில் சமூக நல்லிணக்கத்தை வளர்த்து, திருநெல்வேலியில் IT மற்றும் பசுமை ஆற்றல் வேலைவாய்ப்புகளை உருவாக்குதல்.',
    prioritiesEn: [
      'Stop all untreated sewage into the Thamirabarani and modernize historic irrigation anicuts',
      'Expand Gangaikondan industrial park, renewable energy hubs, and IT jobs for southern graduates',
      'Promote youth unity, Porunai heritage museum, and upgraded flood-resilient drainage',
    ],
    prioritiesTa: [
      'தாமிரபரணி ஆற்றில் கழிவுநீர் கலப்பை முற்றிலும் தடுத்து அணைக்கட்டுகளைப் பராமரித்தல்',
      'கங்கைகொண்டான் தொழிற்பேட்டை, காற்றாலை-சூரிய ஆற்றல் மற்றும் IT வேலைவாய்ப்பு விரிவாக்கம்',
      'மாணவர்-இளைஞர் சமூக நல்லிணக்கம், பொருநை அருங்காட்சியகம் மற்றும் வெள்ளத் தடுப்பு வடிகால்',
    ],
  },
  {
    id: 'tenkasi',
    zone: 'South',
    nameEn: 'Tenkasi',
    nameTa: 'தென்காசி',
    focusEn: 'Courtallam Eco-Tourism, Western Ghats Farming & District Growth',
    focusTa: 'குற்றாலம் சூழல் சுற்றுலா, மலை அடிவார விவசாயம் மற்றும் மாவட்ட வளர்ச்சி',
    overviewEn:
      'Developing Tenkasi’s full district hospital and educational infrastructure while preserving Courtallam’s waterfalls and supporting spice, coconut, paddy, and lemon farmers in the Western Ghats foothills.',
    overviewTa:
      'தென்காசி மாவட்டத்தின் மருத்துவ மற்றும் கல்வி வசதிகளை முழுமையாக மேம்படுத்தி, குற்றால அருவிகளின் இயற்கை வளத்தைப் பாதுகாத்து, எலுமிச்சை, தென்னை, நெல் விவசாயிகளை உயர்த்துதல்.',
    prioritiesEn: [
      'Maintain clean, plastic-free Courtallam tourism amenities and protect Western Ghats streams',
      'Establish agro-processing hubs for Puliyangudi lemons, coconuts, and bananas',
      'Complete full district medical college, rail links, and modern bus stands',
    ],
    prioritiesTa: [
      'பிளாஸ்டிக் இல்லாத தூய குற்றாலம் சுற்றுலா வசதிகள் மற்றும் மலை நீரோடைகள் பாதுகாப்பு',
      'புளியங்குடி எலுமிச்சை, தென்னை மற்றும் வாழை விவசாயிகளுக்கு மதிப்புக்கூட்டு மையம்',
      'மாவட்ட அரசு மருத்துவக் கல்லூரி, இரயில் இணைப்பு மற்றும் நவீன பேருந்து நிலையம்',
    ],
  },
  {
    id: 'thoothukudi',
    zone: 'South',
    nameEn: 'Thoothukudi',
    nameTa: 'தூத்துக்குடி',
    focusEn: 'Port Logistics, Salt-Pan Workers, Pearl Coast & Green Energy',
    focusTa: 'துறைமுக வளர்ச்சி, உப்பளத் தொழிலாளர்கள், மீனவர் நலன் மற்றும் பசுமை ஆற்றல்',
    overviewEn:
      'Growing Thoothukudi into a clean green-hydrogen, port-logistics, and space-tech gateway while standing strongly for salt-pan workers, coastal fisherfolk, flood-proof drainage, and palm-jaggery artisans.',
    overviewTa:
      'தூத்துக்குடியை தூய பசுமை ஹைட்ரஜன், துறைமுக தளவாட மற்றும் விண்வெளித் தொழில் மையமாக வளர்த்து, உப்பளத் தொழிலாளர்கள், மீனவர்கள் மற்றும் பனைத் தொழிலாளர்களின் வாழ்வாதாரத்தைப் பாதுகாத்தல்.',
    prioritiesEn: [
      'Guarantee fair wages, health clinics, and monsoon relief for Thoothukudi salt-pan workers',
      'Build permanent flood-drainage channels and protect Korampallam tank & coastal hamlets',
      'Create local youth job pathways in V.O.C. Port logistics, green energy, and Kulasekarapattinam spaceport ecosystem',
    ],
    prioritiesTa: [
      'உப்பளத் தொழிலாளர்களுக்கு நியாயமான கூலி, மருத்துவம் மற்றும் மழைக்கால நிவாரண உதவி',
      'நிரந்தர வெள்ள வடிகால் அமைப்பு, கோரம்பள்ளம் குளம் மற்றும் கடலோரக் கிராமங்கள் பாதுகாப்பு',
      'வ.உ.சி துறைமுகம், பசுமை ஆற்றல் மற்றும் குலசேகரப்பட்டினம் விண்வெளித் திட்ட வேலைவாய்ப்புகள்',
    ],
  },
  {
    id: 'kanyakumari',
    zone: 'South',
    nameEn: 'Kanyakumari',
    nameTa: 'கன்னியாகுமரி',
    focusEn: 'Rubber & Clove Growers, Coastal Protection & Youth Tech Jobs',
    focusTa: 'இரப்பர்-கிராம்பு விவசாயிகள், கடலோரப் பாதுகாப்பு மற்றும் இளைஞர் வேலைவாய்ப்பு',
    overviewEn:
      'Protecting Kanyakumari’s coastal fishing villages against severe sea erosion, ensuring fair rubber, banana, and clove prices, and creating high-skill IT and marine careers for the district’s highly educated youth.',
    overviewTa:
      'கன்னியாகுமரி மீனவக் கிராமங்களைக் கடல் அரிப்பிலிருந்து பாதுகாத்து, இரப்பர், வாழை, கிராம்பு விவசாயிகளுக்கு நியாய விலை வழங்கி, உயர்கல்வி பெற்ற மாவட்ட இளைஞர்களுக்கு உள்ளூரிலேயே தொழில்நுட்ப வேலைவாய்ப்பு.',
    prioritiesEn: [
      'Build scientific coastal erosion protection, groynes, and modernized fishing harbours',
      'Establish rubber-based manufacturing and spice/banana processing parks with fair pricing',
      'Expand IT/software parks in Nagercoil and clean civic amenities at Kanyakumari’s tri-sea landmark',
    ],
    prioritiesTa: [
      'கடல் அரிப்பைத் தடுக்க அறிவியல் பூர்வ தடுப்புச் சுவர்கள் மற்றும் நவீன மீன்பிடித் துறைமுகங்கள்',
      'இரப்பர் சார்ந்த தொழிற்சாலைகள் மற்றும் கிராம்பு-வாழை மதிப்புக்கூட்டுப் பூங்காக்கள்',
      'நாகர்கோவிலில் IT பூங்கா விரிவாக்கம் மற்றும் முக்கடல் சங்கமச் சுற்றுலா தூய்மைப் பராமரிப்பு',
    ],
  },
];
