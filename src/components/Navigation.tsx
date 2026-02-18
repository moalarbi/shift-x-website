import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';
import { getDirection } from '@/i18n/i18n';

interface NavigationProps {
  currentLang: string;
  onLanguageChange: (lang: string) => void;
}

const Navigation = ({ currentLang, onLanguageChange }: NavigationProps) => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const direction = getDirection(currentLang);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t('nav.home') },
    { href: '#packages', label: t('nav.packages') },
    { href: '#process', label: t('nav.howWeWork') },
    { href: '#portfolio', label: t('nav.portfolio') },
    { href: '#contact', label: t('nav.contact') },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleLanguage = () => {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    onLanguageChange(newLang);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-glass py-3' : 'bg-transparent py-5'
      }`}
      dir={direction}
    >
      <div className="section-container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="text-2xl font-bold text-white hover:text-cyan transition-colors"
          >
            Shift X
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-white/70 hover:text-white transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">
                {currentLang === 'ar' ? 'EN' : 'العربية'}
              </span>
            </button>

            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="glass-btn-primary text-sm"
            >
              {t('nav.bookConsultation')}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu - Side Drawer */}
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ top: '80px' }}
            />
            {/* Menu Drawer */}
            <div 
              className={`lg:hidden fixed z-50 top-[80px] ${direction === 'rtl' ? 'left-0' : 'right-0'} w-[280px] h-[calc(100vh-80px)] bg-dark-100/95 backdrop-blur-xl border-${direction === 'rtl' ? 'r' : 'l'} border-white/10 shadow-2xl transform transition-transform duration-300`}
            >
              <div className="flex flex-col gap-2 p-6">
                {navLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/80 hover:text-cyan hover:bg-white/5 transition-all text-base font-medium py-4 px-4 rounded-xl"
                  >
                    {link.label}
                  </a>
                ))}
                <hr className="border-white/10 my-4" />
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-3 text-white/70 hover:text-white hover:bg-white/5 transition-all py-4 px-4 rounded-xl"
                >
                  <Globe className="w-5 h-5" />
                  <span className="text-base font-medium">
                    {currentLang === 'ar' ? 'English' : 'العربية'}
                  </span>
                </button>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="glass-btn-primary text-center mt-4 mx-4"
                >
                  {t('nav.bookConsultation')}
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
