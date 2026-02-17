import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n/i18n';
import { getDirection } from '@/i18n/i18n';

// Components
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

// Sections
import Hero from '@/sections/Hero';
import Segments from '@/sections/Segments';
import About from '@/sections/About';
import Services from '@/sections/Services';
import Packages from '@/sections/Packages';
import Comparison from '@/sections/Comparison';
import Process from '@/sections/Process';
import Portfolio from '@/sections/Portfolio';
import Contact from '@/sections/Contact';

// Pages
import PolicyPage from '@/pages/PolicyPage';

import './App.css';

type ViewState = 'home' | 'terms' | 'privacy' | 'refund' | 'sla';

function App() {
  const { i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language || 'ar');
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedSegment, setSelectedSegment] = useState<string | undefined>();

  useEffect(() => {
    // Set initial language direction
    const direction = getDirection(currentLang);
    document.documentElement.dir = direction;
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
    const direction = getDirection(lang);
    document.documentElement.dir = direction;
    document.documentElement.lang = lang;
  };

  const handleNavigate = (page: string) => {
    if (page === 'home') {
      setCurrentView('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentView(page as ViewState);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSegmentSelect = (segment: string) => {
    setSelectedSegment(segment);
    // Scroll to packages section
    document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Render policy page
  if (currentView !== 'home') {
    return (
      <div className="min-h-screen bg-dark">
        <Navigation 
          currentLang={currentLang} 
          onLanguageChange={handleLanguageChange} 
        />
        <PolicyPage 
          currentLang={currentLang} 
          policyType={currentView}
          onBack={() => handleNavigate('home')}
        />
        <Footer 
          currentLang={currentLang} 
          onNavigate={handleNavigate} 
        />
        <WhatsAppButton currentLang={currentLang} />
      </div>
    );
  }

  // Render home page
  return (
    <div className="min-h-screen bg-dark">
      <Navigation 
        currentLang={currentLang} 
        onLanguageChange={handleLanguageChange} 
      />
      
      <main>
        <Hero currentLang={currentLang} />
        <Segments 
          currentLang={currentLang} 
          onSegmentSelect={handleSegmentSelect}
        />
        <About currentLang={currentLang} />
        <Services currentLang={currentLang} />
        <Packages 
          currentLang={currentLang} 
          selectedSegment={selectedSegment}
        />
        <Comparison currentLang={currentLang} />
        <Process currentLang={currentLang} />
        <Portfolio currentLang={currentLang} />
        <Contact currentLang={currentLang} />
      </main>
      
      <Footer 
        currentLang={currentLang} 
        onNavigate={handleNavigate} 
      />
      
      <WhatsAppButton currentLang={currentLang} />
    </div>
  );
}

export default App;
