import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import WelfareOriginSection from './components/WelfareOriginSection';
import FlagShowcase from './components/FlagShowcase';
import CoreValues from './components/CoreValues';
import HeritageSplit from './components/HeritageSplit';
import QuoteSection from './components/QuoteSection';
import TvkArchiveSection from './components/TvkArchiveSection';
import Blog from './components/Blog';
import Gallery from './components/Gallery';
import FinalPoster from './components/FinalPoster';
import HomeContactForm from './components/HomeContactForm';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SeoHead from './components/SeoHead';
import AppDownloadModal from './components/AppDownloadModal';
import { NAV_LINKS } from './data/posterContent';

const PATH_TO_PAGE = Object.fromEntries(NAV_LINKS.map((l) => [l.path, l.id]));
const PAGE_TO_PATH = Object.fromEntries(NAV_LINKS.map((l) => [l.id, l.path]));

function resolvePageFromPath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return PATH_TO_PAGE[clean] || 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(() =>
    resolvePageFromPath(window.location.pathname)
  );
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  /* Keep browser Back / Forward buttons synced with active page */
  useEffect(() => {
    const onPopState = () => {
      setActivePage(resolvePageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (pageId) => {
    const targetId = PAGE_TO_PATH[pageId] ? pageId : 'home';
    const targetPath = PAGE_TO_PATH[targetId] || '/';

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: targetId }, '', targetPath);
    }

    setActivePage(targetId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDownload = () => setDownloadModalOpen(true);

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return (
          <div key="about" className="tvk-modal-in pt-16">
            <Introduction />
            <WelfareOriginSection />
            <FlagShowcase />
            <HeritageSplit />
          </div>
        );
      case 'vision':
        return (
          <div key="vision" className="tvk-modal-in pt-16">
            <Blog />
            <TvkArchiveSection />
            <CoreValues />
            <QuoteSection />
          </div>
        );
      case 'blog':
        return (
          <div key="blog" className="tvk-modal-in pt-16">
            <Blog />
          </div>
        );
      case 'gallery':
        return (
          <div key="gallery" className="tvk-modal-in pt-16">
            <Gallery />
          </div>
        );
      case 'contact':
        return (
          <div key="contact" className="tvk-modal-in pt-16">
            <ContactSection />
            <HomeContactForm />
            <FinalPoster onOpenDownload={openDownload} onNavigate={navigateTo} />
          </div>
        );
      case 'home':
      default:
        return (
          <div key="home" className="tvk-modal-in">
            <Hero onNavigate={navigateTo} />
            <Introduction />
            <WelfareOriginSection />
            <FlagShowcase />
            <CoreValues />
            <QuoteSection />
            <TvkArchiveSection />
            <HeritageSplit />
            <Blog />
            <Gallery />
            <HomeContactForm />
            <FinalPoster onOpenDownload={openDownload} onNavigate={navigateTo} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <SeoHead activePage={activePage} />
      <Header
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenDownload={openDownload}
      />
      <main className="bg-white">{renderPage()}</main>
      <Footer onNavigate={navigateTo} />
      <AppDownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
}
