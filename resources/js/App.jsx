import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import FlagShowcase from './components/FlagShowcase';
import CoreValues from './components/CoreValues';
import HeritageSplit from './components/HeritageSplit';
import QuoteSection from './components/QuoteSection';
import Blog from './components/Blog';
import Gallery from './components/Gallery';
import FinalPoster from './components/FinalPoster';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SeoHead from './components/SeoHead';

/**
 * TVK Cinematic Digital Poster Website (Laravel 13 + React, White, Red & Gold Theme).
 * Supports switching between Home, About, Vision, Blog, Gallery, and Contact views,
 * plus English / Tamil content switching (while keeping menu bar options in English).
 */
export default function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return (
          <div className="pt-12">
            <Introduction />
            <FlagShowcase />
            <HeritageSplit />
          </div>
        );
      case 'vision':
        return (
          <div className="pt-12">
            <CoreValues />
            <QuoteSection />
            <HeritageSplit />
          </div>
        );
      case 'blog':
        return <Blog />;
      case 'gallery':
        return (
          <div className="pt-12">
            <Gallery />
          </div>
        );
      case 'contact':
        return <ContactSection />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            <Introduction />
            <FlagShowcase />
            <CoreValues />
            <HeritageSplit />
            <QuoteSection />
            <Blog />
            <Gallery />
            <FinalPoster />
          </>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] text-[#1A0808] poster-grain">
      <SeoHead activePage={activePage} />
      <Preloader />
      <Header activePage={activePage} onNavigate={setActivePage} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
