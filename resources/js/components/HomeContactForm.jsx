import { useState } from 'react';
import { Send, CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './Reveal';

export default function HomeContactForm() {
  const { isTamil } = useLanguage();
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({ name: '', phone: '', email: '' });
    setSubmitted(false);
  };

  return (
    <section
      id="home-contact"
      className="overflow-x-clip border-t border-neutral-200 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Intro */}
          <Reveal variant="left" className="lg:col-span-5">
            <p className="font-tamil text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              {isTamil ? 'தொடர்பு கொள்ள' : 'Get In Touch'}
            </p>
            <h2 className="font-tamil mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              {isTamil ? 'எங்களைத் தொடர்பு கொள்ளுங்கள்' : 'Connect With Us'}
            </h2>
            <p className="font-tamil mt-3 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
              {isTamil
                ? 'உங்களுக்கு ஏதேனும் கேள்வி, கருத்து அல்லது தொடர்பு கொள்ள வேண்டுமென்றால் உங்கள் பெயர், தொலைபேசி எண் மற்றும் மின்னஞ்சல் விவரங்களைப் பதிவு செய்யுங்கள்.'
                : 'Have a question, suggestion, or want to reach our team? Share your name, phone number, and email below and we will get in touch.'}
            </p>

            <div className="mt-6 space-y-2.5 border-t border-neutral-200 pt-5 font-tamil text-sm text-neutral-700">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C8102E]" />
                <span>{isTamil ? 'கோயம்புத்தூர், தமிழ்நாடு' : 'Coimbatore, Tamil Nadu'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C8102E]" />
                <a href="tel:+918148341267" className="font-semibold hover:text-[#C8102E]">
                  +91 81483 41267
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C8102E]" />
                <a
                  href="mailto:tvkposters@gmail.com"
                  className="font-semibold hover:text-[#C8102E]"
                >
                  tvkposters@gmail.com
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Contact Form Card */}
          <Reveal variant="right" delay={80} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <div className="h-1 w-full tvk-flag-bar" aria-hidden="true" />
              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="tvk-modal-in py-6 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#C8102E]" />
                    <h3 className="font-tamil mt-3 text-xl font-extrabold text-neutral-900">
                      {isTamil ? `நன்றி, ${form.name}!` : `Thank you, ${form.name}!`}
                    </h3>
                    <p className="font-tamil mt-2 text-sm text-neutral-600">
                      {isTamil
                        ? 'உங்கள் தொடர்பு விவரங்கள் வெற்றிகரமாகப் பதிவு செய்யப்பட்டுள்ளன. விரைவில் தொடர்பு கொள்வோம்.'
                        : 'Your details have been submitted successfully. Our team will get back to you soon.'}
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 rounded-md border border-neutral-300 bg-white px-5 py-2.5 font-tamil text-xs font-bold text-neutral-900 transition-colors hover:border-[#C8102E] hover:text-[#C8102E]"
                    >
                      {isTamil ? 'மீண்டும் அனுப்ப' : 'Send Another'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="font-tamil block text-xs font-bold text-neutral-800"
                        >
                          {isTamil ? 'பெயர்' : 'Name'}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder={isTamil ? 'உங்கள் பெயர்' : 'Enter your name'}
                          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 font-tamil text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#C8102E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="font-tamil block text-xs font-bold text-neutral-800"
                        >
                          {isTamil ? 'தொலைபேசி எண்' : 'Phone Number'}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder={isTamil ? '+91 98765 43210' : '+91 98765 43210'}
                          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 font-tamil text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#C8102E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-tamil block text-xs font-bold text-neutral-800"
                      >
                        {isTamil ? 'மின்னஞ்சல்' : 'Email'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={isTamil ? 'you@example.com' : 'you@example.com'}
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 font-tamil text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#C8102E] focus:outline-none"
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="tvk-btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C8102E] px-6 py-3 font-tamil text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#990D23] hover:shadow-md sm:w-auto"
                      >
                        <span>{isTamil ? 'சமர்ப்பி' : 'Submit'}</span>
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
