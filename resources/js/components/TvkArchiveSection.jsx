import { useState } from 'react';
import {
  BookOpen,
  Users,
  MapPin,
  ShieldCheck,
  Search,
  Check,
  ChevronRight,
} from 'lucide-react';
import {
  POLICY_MANIFESTO,
  GUIDING_LEADERS,
  DISTRICTS_VISION,
  DISTRICT_ZONES,
  MOVEMENT_WINGS,
  CONFERENCE_DECLARATIONS,
} from '../data/posterContent';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

const TABS = [
  { id: 'manifesto', en: 'Policy Manifesto (12)', ta: 'கொள்கை அறிக்கை (12)', icon: BookOpen },
  { id: 'leaders', en: 'Guiding Leaders (5)', ta: 'கொள்கை வழிகாட்டிகள் (5)', icon: Users },
  { id: 'districts', en: '38 Districts Vision', ta: '38 மாவட்ட வளர்ச்சித் திட்டம்', icon: MapPin },
  { id: 'wings', en: 'Wings & Charter', ta: 'அணிகள் & பிரகடனம்', icon: ShieldCheck },
];

export default function TvkArchiveSection() {
  const { isTamil } = useLanguage();
  const [activeTab, setActiveTab] = useState('manifesto');
  const [activeChapterId, setActiveChapterId] = useState(POLICY_MANIFESTO[0].id);
  const [activeLeaderId, setActiveLeaderId] = useState(GUIDING_LEADERS[0].id);
  const [activeZone, setActiveZone] = useState('All');
  const [districtQuery, setDistrictQuery] = useState('');

  const activeChapter =
    POLICY_MANIFESTO.find((c) => c.id === activeChapterId) || POLICY_MANIFESTO[0];

  const activeLeader =
    GUIDING_LEADERS.find((l) => l.id === activeLeaderId) || GUIDING_LEADERS[0];

  const filteredDistricts = DISTRICTS_VISION.filter((d) => {
    const matchesZone = activeZone === 'All' || d.zone === activeZone;
    if (!matchesZone) return false;
    const q = districtQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      d.nameEn.toLowerCase().includes(q) ||
      d.nameTa.includes(q) ||
      d.focusEn.toLowerCase().includes(q) ||
      d.focusTa.includes(q) ||
      d.overviewEn.toLowerCase().includes(q) ||
      d.overviewTa.includes(q)
    );
  });

  return (
    <section
      id="manifesto-archive"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Heading */}
        <Reveal variant="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                {isTamil ? 'முழுமையான கொள்கை & மாவட்ட ஆவணம்' : 'Complete Movement Charter'}
              </p>
              <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                {isTamil
                  ? 'கொள்கை அறிக்கை, வழிகாட்டிகள் & 38 மாவட்டத் திட்டம்'
                  : 'Manifesto, Guiding Leaders & All 38 Districts Vision'}
              </h2>
              <p className="font-tamil mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {isTamil
                  ? 'தமிழக வெற்றிக் கழகத்தின் 12 விரிவான கொள்கை அத்தியாயங்கள், 5 கொள்கை வழிகாட்டிகளின் வரலாறு, 38 மாவட்டங்களின் உள்ளூர் வளர்ச்சிப் பார்வை மற்றும் 8 கள அணிகளின் செயல்பாடுகள்.'
                  : 'Explore all 12 detailed policy chapters, biographies of our 5 ideological leaders, localized plans for all 38 districts of Tamil Nadu, and our 8 grassroots movement wings.'}
              </p>
            </div>

            {/* Clean Interactive Tabs — 2x2 Grid on Mobile, Inline on Desktop */}
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 font-tamil text-xs font-bold transition-all duration-200 sm:justify-start sm:gap-2 sm:px-4 sm:text-sm ${
                      isActive
                        ? 'bg-[#C8102E] text-white shadow-sm'
                        : 'border border-neutral-200 bg-white text-neutral-700 hover:border-[#C8102E] hover:text-[#C8102E]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{isTamil ? tab.ta : tab.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* ===================== TAB 1: 12-CHAPTER POLICY MANIFESTO ===================== */}
        {activeTab === 'manifesto' && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
            {/* Mobile Compact Chapter Picker (Shows Content Immediately Without Scrolling 12 Buttons) */}
            <div className="lg:hidden">
              <label
                htmlFor="mobile-chapter-select"
                className="font-tamil mb-1.5 block text-xs font-bold text-neutral-600"
              >
                {isTamil ? 'அத்தியாயத்தைத் தேர்ந்தெடுக்கவும்:' : 'Select Policy Chapter:'}
              </label>
              <select
                id="mobile-chapter-select"
                value={activeChapter.id}
                onChange={(e) => setActiveChapterId(e.target.value)}
                className="w-full rounded-xl border-2 border-[#C8102E] bg-white px-3.5 py-3 font-tamil text-sm font-bold text-neutral-900 focus:outline-none"
              >
                {POLICY_MANIFESTO.map((chapter) => (
                  <option key={chapter.id} value={chapter.id}>
                    {chapter.chapterNo}. {isTamil ? chapter.titleTa : chapter.titleEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop Chapter Selector Sidebar */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="grid grid-cols-1 gap-2">
                {POLICY_MANIFESTO.map((chapter) => {
                  const isSelected = chapter.id === activeChapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveChapterId(chapter.id)}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 ${
                        isSelected
                          ? 'border-[#C8102E] bg-[#C8102E] text-white shadow-sm'
                          : 'border-neutral-200 bg-white text-neutral-800 hover:border-[#C8102E]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-extrabold ${
                            isSelected
                              ? 'bg-[#FACC15] text-neutral-900'
                              : 'bg-neutral-100 text-[#C8102E]'
                          }`}
                        >
                          {chapter.chapterNo}
                        </span>
                        <span className="font-tamil truncate text-xs font-bold sm:text-sm">
                          {isTamil ? chapter.titleTa : chapter.titleEn}
                        </span>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#FACC15]' : 'text-neutral-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Chapter Full Editorial View */}
            <div className="lg:col-span-8">
              <article
                key={activeChapter.id}
                className="tvk-modal-in rounded-2xl border border-neutral-200 bg-white p-5 sm:p-9"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded bg-[#FACC15] px-2.5 py-0.5 font-tamil text-xs font-bold text-neutral-900">
                    {isTamil
                      ? `அத்தியாயம் ${activeChapter.chapterNo}`
                      : `Chapter ${activeChapter.chapterNo}`}
                  </span>
                  <span className="font-tamil text-xs font-semibold text-neutral-500">
                    {isTamil ? activeChapter.subtitleTa : activeChapter.subtitleEn}
                  </span>
                </div>

                <h3 className="font-tamil mt-3 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                  {isTamil ? activeChapter.titleTa : activeChapter.titleEn}
                </h3>

                <blockquote className="my-6 border-l-4 border-[#C8102E] pl-4 font-tamil text-base font-bold text-neutral-800 sm:text-lg">
                  “{isTamil ? activeChapter.quoteTa : activeChapter.quoteEn}”
                </blockquote>

                <div className="space-y-4 font-tamil text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {(isTamil ? activeChapter.paragraphsTa : activeChapter.paragraphsEn).map(
                    (para, i) => (
                      <p key={i}>{para}</p>
                    )
                  )}
                </div>

                <div className="mt-8 border-t border-neutral-200 pt-6">
                  <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                    {isTamil ? 'முக்கிய செயல் உறுதிமொழிகள்' : 'Key Policy Commitments'}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {(isTamil
                      ? activeChapter.commitmentsTa
                      : activeChapter.commitmentsEn
                    ).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 font-tamil text-sm font-medium text-neutral-800"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8102E] text-white">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        )}

        {/* ===================== TAB 2: 5 GUIDING LEADERS ===================== */}
        {activeTab === 'leaders' && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
            {/* Mobile Horizontal Leader Selector + Desktop Sidebar */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0">
              {GUIDING_LEADERS.map((leader) => {
                const isSelected = leader.id === activeLeader.id;
                return (
                  <button
                    key={leader.id}
                    type="button"
                    onClick={() => setActiveLeaderId(leader.id)}
                    className={`w-[220px] shrink-0 rounded-xl border p-3.5 text-left transition-all duration-150 sm:p-4 lg:w-full ${
                      isSelected
                        ? 'border-[#C8102E] bg-[#C8102E] text-white shadow-sm'
                        : 'border-neutral-200 bg-white text-neutral-900 hover:border-[#C8102E]'
                    }`}
                  >
                    <p
                      className={`text-xs font-bold ${
                        isSelected ? 'text-[#FACC15]' : 'text-[#C8102E]'
                      }`}
                    >
                      {isTamil ? leader.eraTa : leader.eraEn}
                    </p>
                    <h3 className="font-tamil mt-1 text-base font-extrabold">
                      {isTamil ? leader.nameTa : leader.nameEn}
                    </h3>
                    <p
                      className={`font-tamil mt-1 text-xs ${
                        isSelected ? 'text-white/90' : 'text-neutral-600'
                      }`}
                    >
                      {isTamil ? leader.roleTa : leader.roleEn}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <article
                key={activeLeader.id}
                className="tvk-modal-in rounded-2xl border border-neutral-200 bg-white p-6 sm:p-9"
              >
                <span className="inline-block rounded bg-[#FACC15] px-2.5 py-0.5 text-xs font-bold text-neutral-900">
                  {isTamil ? activeLeader.eraTa : activeLeader.eraEn}
                </span>
                <h3 className="font-tamil mt-3 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                  {isTamil ? activeLeader.nameTa : activeLeader.nameEn}
                </h3>
                <p className="font-tamil mt-1 text-sm font-bold text-[#C8102E]">
                  {isTamil ? activeLeader.roleTa : activeLeader.roleEn}
                </p>

                <p className="font-tamil mt-4 border-l-4 border-[#C8102E] pl-4 text-base font-semibold text-neutral-800">
                  {isTamil ? activeLeader.summaryTa : activeLeader.summaryEn}
                </p>

                <div className="mt-6 space-y-4 font-tamil text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {(isTamil ? activeLeader.biographyTa : activeLeader.biographyEn).map(
                    (para, i) => (
                      <p key={i}>{para}</p>
                    )
                  )}
                </div>

                <div className="mt-8 border-t border-neutral-200 pt-6">
                  <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                    {isTamil ? 'நாம் பின்பற்றும் நெறிகள்' : 'Enduring Principles'}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {(isTamil ? activeLeader.principlesTa : activeLeader.principlesEn).map(
                      (p, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 rounded-lg border border-neutral-200 bg-white p-3 font-tamil text-sm font-medium text-neutral-800"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E] stroke-[2.5]" />
                          <span>{p}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        )}

        {/* ===================== TAB 3: ALL 38 DISTRICTS VISION ===================== */}
        {activeTab === 'districts' && (
          <div className="mt-10">
            {/* Zone Filter + Instant Search */}
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex flex-wrap gap-2">
                {DISTRICT_ZONES.map((zone) => {
                  const isActive = activeZone === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZone(zone.id)}
                      className={`rounded-md px-3.5 py-1.5 font-tamil text-xs font-bold transition-colors ${
                        isActive
                          ? 'bg-[#C8102E] text-white'
                          : 'border border-neutral-200 bg-white text-neutral-700 hover:border-[#C8102E] hover:text-[#C8102E]'
                      }`}
                    >
                      {isTamil ? zone.ta : zone.en}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={districtQuery}
                  onChange={(e) => setDistrictQuery(e.target.value)}
                  placeholder={
                    isTamil ? 'மாவட்டம் தேடுங்கள் (எ.கா. மதுரை)...' : 'Search district (e.g. Madurai)...'
                  }
                  className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 font-tamil text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#C8102E] focus:outline-none"
                />
              </div>
            </div>

            <p className="font-tamil mt-4 text-xs font-semibold text-neutral-500">
              {isTamil
                ? `${filteredDistricts.length} மாவட்டங்கள் காட்டப்படுகின்றன`
                : `Showing ${filteredDistricts.length} of 38 districts`}
            </p>

            {/* Districts Grid */}
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredDistricts.map((district) => (
                <article
                  key={district.id}
                  className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-tamil text-lg font-extrabold text-neutral-900">
                      {isTamil ? district.nameTa : district.nameEn}
                    </h3>
                    <span className="rounded bg-[#FACC15] px-2 py-0.5 font-tamil text-[10px] font-bold text-neutral-900">
                      {isTamil
                        ? DISTRICT_ZONES.find((z) => z.id === district.zone)?.ta
                        : DISTRICT_ZONES.find((z) => z.id === district.zone)?.en}
                    </span>
                  </div>

                  <p className="font-tamil mt-1.5 text-xs font-bold text-[#C8102E]">
                    {isTamil ? district.focusTa : district.focusEn}
                  </p>

                  <p className="font-tamil mt-3 text-sm leading-relaxed text-neutral-700">
                    {isTamil ? district.overviewTa : district.overviewEn}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-neutral-200 pt-4">
                    {(isTamil ? district.prioritiesTa : district.prioritiesEn).map((p, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 font-tamil text-xs leading-relaxed text-neutral-700"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8102E] stroke-[2.5]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ===================== TAB 4: 8 WINGS & 10 DECLARATIONS ===================== */}
        {activeTab === 'wings' && (
          <div className="mt-10 space-y-12">
            {/* 8 Grassroots Wings */}
            <div>
              <h3 className="font-tamil text-xl font-extrabold text-neutral-900 sm:text-2xl">
                {isTamil ? 'கழகத்தின் 8 கள அணிகள்' : '8 Grassroots Movement Wings'}
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {MOVEMENT_WINGS.map((wing, idx) => (
                  <article
                    key={wing.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-md"
                  >
                    <div
                      className={`h-1.5 w-full ${idx % 2 === 0 ? 'bg-[#C8102E]' : 'bg-[#FACC15]'}`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <h4 className="font-tamil text-base font-extrabold text-neutral-900">
                        {isTamil ? wing.nameTa : wing.nameEn}
                      </h4>
                      <p className="font-tamil mt-1 text-xs font-bold text-[#C8102E]">
                        {isTamil ? wing.focusTa : wing.focusEn}
                      </p>
                      <p className="font-tamil mt-3 text-sm leading-relaxed text-neutral-600">
                        {isTamil ? wing.descriptionTa : wing.descriptionEn}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-neutral-200 pt-4">
                        {(isTamil ? wing.activitiesTa : wing.activitiesEn).map((act, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 font-tamil text-xs text-neutral-700"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8102E]" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* 10 Core Declarations */}
            <div className="border-t border-neutral-200 pt-10">
              <h3 className="font-tamil text-xl font-extrabold text-neutral-900 sm:text-2xl">
                {isTamil
                  ? 'தமிழக வெற்றிக் கழகத்தின் 10 அடிப்படைப் பிரகடனங்கள்'
                  : '10 Core Principles & Citizen Charter'}
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {CONFERENCE_DECLARATIONS.map((decl) => (
                  <div
                    key={decl.no}
                    className="flex items-start gap-4 rounded-xl border border-neutral-200 bg-white p-4"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#C8102E] font-display text-xs font-black text-[#FACC15]">
                      {decl.no}
                    </span>
                    <p className="font-tamil text-sm font-medium leading-relaxed text-neutral-800">
                      {isTamil ? decl.ta : decl.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
