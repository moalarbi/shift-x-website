import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Star } from 'lucide-react';
import { getDirection, getWhatsAppMessage } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface PackagesProps {
  currentLang: string;
  selectedSegment?: string;
}

const Packages = ({ currentLang, selectedSegment }: PackagesProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(currentLang);

  const packages = [
    {
      id: 'basic',
      name: t('packages.basic.name'),
      price: t('packages.basic.price'),
      period: t('packages.basic.period'),
      description: t('packages.basic.description'),
      features: t('packages.basic.features', { returnObjects: true }) as string[],
      cta: t('packages.basic.cta'),
      featured: false,
    },
    {
      id: 'complete',
      name: t('packages.complete.name'),
      price: t('packages.complete.price'),
      period: t('packages.complete.period'),
      description: t('packages.complete.description'),
      features: t('packages.complete.features', { returnObjects: true }) as string[],
      cta: t('packages.complete.cta'),
      featured: true,
    },
    {
      id: 'advanced',
      name: t('packages.advanced.name'),
      price: t('packages.advanced.price'),
      period: t('packages.advanced.period'),
      description: t('packages.advanced.description'),
      features: t('packages.advanced.features', { returnObjects: true }) as string[],
      cta: t('packages.advanced.cta'),
      featured: false,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.package-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePackageSelect = (pkg: typeof packages[0]) => {
    const segmentName = selectedSegment 
      ? t(`comparison.segments.${selectedSegment as 'entrepreneurs' | 'existingStores' | 'b2b'}`)
      : currentLang === 'ar' ? 'غير محدد' : 'Not specified';
    
    const city = currentLang === 'ar' ? 'الرياض' : 'Riyadh';
    const message = getWhatsAppMessage(currentLang, pkg.name, segmentName, city);
    const whatsappUrl = `https://wa.me/966537311886?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section
      ref={sectionRef}
      id="packages"
      className="py-20 lg:py-28 relative"
      dir={direction}
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('packages.title')}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('packages.subtitle')}
          </p>
        </div>

        {/* Discount Banner */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 glass-card px-6 py-3 border-cyan/30">
            <Star className="w-5 h-5 text-cyan fill-cyan" />
            <span className="text-cyan font-semibold">
              {t('packages.firstMonthDiscount')}
            </span>
          </div>
        </div>

        {/* Package Cards */}
        <div
          ref={cardsRef}
          className="flex flex-col md:grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
        >
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`package-card relative flex flex-col w-full ${
                pkg.featured ? 'featured md:scale-105 md:-my-4 order-first md:order-none' : ''
              }`}
            >
              {/* Featured Badge */}
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="badge-cyan flex items-center gap-1">
                    <Star className="w-3 h-3 fill-cyan" />
                    {t('packages.mostRequested')}
                  </span>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="text-white/60 text-sm mb-4">
                  {pkg.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-cyan">
                    {pkg.price}
                  </span>
                  <span className="text-white/60 text-sm">
                    {pkg.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="flex-1 space-y-3 mb-8">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="feature-check flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-cyan" />
                    </div>
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handlePackageSelect(pkg)}
                className={`w-full py-4 rounded-3xl font-semibold transition-all duration-300 ${
                  pkg.featured
                    ? 'glass-btn-primary'
                    : 'glass-btn-secondary'
                }`}
              >
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Compare Link */}
        <div className="mt-12 text-center">
          <a
            href="#comparison"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#comparison')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-cyan hover:text-cyan-300 transition-colors inline-flex items-center gap-2"
          >
            {t('packages.comparePackages')}
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Packages;
