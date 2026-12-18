import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { PORTFOLIO_ITEMS } from './data/portfolioData';
import { useSeoMetadata } from './hooks/useSeoMetadata';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import Services from './components/Services';
import Approach from './components/Approach';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import Toast from './components/Toast';

export default function App() {
  useSeoMetadata();

  const [activeSection, setActiveSection] = useState('hero');
  const [activeVideo, setActiveVideo] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Commercial & Advertising');
  const [selectedPackage, setSelectedPackage] = useState('STANDARD — $45');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const sectionIds = ['hero', 'work', 'services', 'approach', 'pricing', 'about', 'contact'];
    const handleScroll = () => {
      const offset = window.scrollY + 220;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= offset) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const copyToClipboard = (text, confirmationText) => {
    const notify = () => setToastMessage(confirmationText || 'Copied');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(notify)
        .catch(() => {
          const area = document.createElement('textarea');
          area.value = text;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
          notify();
        });
      return;
    }

    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
    notify();
  };

  const handleCommissionCategory = (category) => {
    setSelectedCategory(category);
    setToastMessage(`Brief set to ${category}`);
    scrollToSection('contact');
  };

  const handleSelectService = (service) => {
    setSelectedCategory(service.category);
    setToastMessage(`Brief set to ${service.title}`);
    scrollToSection('contact');
  };

  const handleSelectPackage = (pkgLabel) => {
    setSelectedPackage(pkgLabel);
    setToastMessage(`Selected ${pkgLabel}`);
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#111210] text-[#F2F0EA] font-sans antialiased">
        <div className="film-grain" aria-hidden="true" />

        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          <Hero onNavigate={scrollToSection} onOpenVideo={setActiveVideo} />
          <SelectedWork
            onOpenVideo={setActiveVideo}
            onCommissionCategory={handleCommissionCategory}
          />
          <Services onSelectService={handleSelectService} />
          <Approach />
          <Pricing
            selectedPackage={selectedPackage}
            onSelectPackage={handleSelectPackage}
          />
          <About />
          <Contact
            selectedCategory={selectedCategory}
            selectedPackage={selectedPackage}
            onCategoryChange={setSelectedCategory}
            onPackageChange={setSelectedPackage}
            onCopyText={copyToClipboard}
          />
        </main>

        <Footer onNavigate={scrollToSection} />

        <VideoModal
          video={activeVideo}
          videos={PORTFOLIO_ITEMS}
          onSelectVideo={setActiveVideo}
          onClose={() => setActiveVideo(null)}
          onCopyLink={copyToClipboard}
        />

        <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      </div>
    </MotionConfig>
  );
}
