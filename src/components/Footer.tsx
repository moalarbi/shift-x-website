import { useTranslation } from 'react-i18next';
import { getDirection } from '@/i18n/i18n';

interface FooterProps {
  currentLang: string;
  onNavigate: (page: string) => void;
}

const Footer = ({ currentLang, onNavigate }: FooterProps) => {
  const { t } = useTranslation();
  const direction = getDirection(currentLang);

  const navLinks = [
    { href: '#home', label: t('nav.home') },
    { href: '#packages', label: t('nav.packages') },
    { href: '#process', label: t('nav.howWeWork') },
    { href: '#portfolio', label: t('nav.portfolio') },
    { href: '#contact', label: t('nav.contact') },
  ];

  const policyLinks = [
    { key: 'terms', label: t('footer.links.terms') },
    { key: 'privacy', label: t('footer.links.privacy') },
    { key: 'refund', label: t('footer.links.refund') },
    { key: 'sla', label: t('footer.links.sla') },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-8 md:py-12 border-t border-white/5" dir={direction}>
      <div className="section-container">
        <div className="flex flex-col items-center gap-6 md:gap-8">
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

          {/* Navigation Links - Vertical on mobile */}
          <nav className="flex flex-col md:flex-row items-center gap-3 md:gap-6 w-full md:w-auto">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-white/60 hover:text-white transition-colors text-sm py-2 px-4 md:px-0 rounded-lg md:rounded-none hover:bg-white/5 md:hover:bg-transparent w-full md:w-auto text-center"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full h-px bg-white/10 md:hidden" />

          {/* Policy Links - Vertical on mobile */}
          <nav className="flex flex-col md:flex-row items-center gap-2 md:gap-4 w-full md:w-auto">
            {policyLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => onNavigate(link.key)}
                className="text-white/40 hover:text-white/70 transition-colors text-xs py-2 px-4 md:px-0 rounded-lg md:rounded-none hover:bg-white/5 md:hover:bg-transparent w-full md:w-auto text-center"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-8 md:mt-10 pt-6 border-t border-white/5 text-center">
          <p className="text-white/40 text-sm">
            {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
