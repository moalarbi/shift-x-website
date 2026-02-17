import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, X, Minus, ChevronLeft, ChevronRight } from 'lucide-react';
import { getDirection, getWhatsAppMessage } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface ComparisonProps {
  currentLang: string;
}

const Comparison = ({ currentLang }: ComparisonProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const [activeSegment, setActiveSegment] = useState<'entrepreneurs' | 'existingStores' | 'b2b'>('entrepreneurs');
  const direction = getDirection(currentLang);

  const segments = [
    { id: 'entrepreneurs', label: t('comparison.segments.entrepreneurs') },
    { id: 'existingStores', label: t('comparison.segments.existingStores') },
    { id: 'b2b', label: t('comparison.segments.b2b') },
  ] as const;

  const features = [
    { key: 'branding', label: t('comparison.features.branding') },
    { key: 'website', label: t('comparison.features.website') },
    { key: 'googleAds', label: t('comparison.features.googleAds') },
    { key: 'metaAds', label: t('comparison.features.metaAds') },
    { key: 'monthlyManagement', label: t('comparison.features.monthlyManagement') },
    { key: 'support', label: t('comparison.features.support') },
  ];

  const packages = [
    { id: 'basic', name: t('packages.basic.name') },
    { id: 'complete', name: t('packages.complete.name'), featured: true },
    { id: 'advanced', name: t('packages.advanced.name') },
  ];

  const comparisonData: Record<string, Record<string, ('included' | 'notIncluded' | 'partial')[]>> = {
    entrepreneurs: {
      basic: ['included', 'included', 'notIncluded', 'notIncluded', 'notIncluded', 'partial'],
      complete: ['included', 'included', 'included', 'included', 'notIncluded', 'included'],
      advanced: ['included', 'included', 'included', 'included', 'included', 'included'],
    },
    existingStores: {
      basic: ['included', 'included', 'notIncluded', 'notIncluded', 'notIncluded', 'partial'],
      complete: ['included', 'included', 'included', 'included', 'partial', 'included'],
      advanced: ['included', 'included', 'included', 'included', 'included', 'included'],
    },
    b2b: {
      basic: ['partial', 'included', 'notIncluded', 'notIncluded', 'notIncluded', 'partial'],
      complete: ['included', 'included', 'included', 'included', 'partial', 'included'],
      advanced: ['included', 'included', 'included', 'included', 'included', 'included'],
    },
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        tableRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getFeatureIcon = (status: 'included' | 'notIncluded' | 'partial') => {
    switch (status) {
      case 'included':
        return <Check className="w-5 h-5 text-cyan" />;
      case 'notIncluded':
        return <X className="w-5 h-5 text-white/30" />;
      case 'partial':
        return <Minus className="w-5 h-5 text-cyan/50" />;
    }
  };

  const getFeatureLabel = (status: 'included' | 'notIncluded' | 'partial') => {
    switch (status) {
      case 'included':
        return t('comparison.included');
      case 'notIncluded':
        return t('comparison.notIncluded');
      case 'partial':
        return t('comparison.partial');
    }
  };

  const handleSelectPackage = (pkgName: string) => {
    const segmentName = t(`comparison.segments.${activeSegment}`);
    const city = currentLang === 'ar' ? 'الرياض' : 'Riyadh';
    const message = getWhatsAppMessage(currentLang, pkgName, segmentName, city);
    const whatsappUrl = `https://wa.me/966537311886?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section
      ref={sectionRef}
      id="comparison"
      className="py-20 lg:py-28 relative"
      dir={direction}
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('comparison.title')}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('comparison.subtitle')}
          </p>
        </div>

        {/* Segment Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {segments.map((segment) => (
            <button
              key={segment.id}
              onClick={() => setActiveSegment(segment.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeSegment === segment.id
                  ? 'bg-cyan text-dark'
                  : 'bg-dark-100 text-white/70 hover:text-white hover:bg-dark-200'
              }`}
            >
              {segment.label}
            </button>
          ))}
        </div>

        {/* Comparison Table */}
        <div ref={tableRef} className="overflow-x-auto -mx-4 px-4">
          <div className="min-w-[600px]">
            <table className="w-full">
              {/* Header */}
              <thead>
                <tr>
                  <th className="text-left p-4 text-white/60 font-medium">
                    {currentLang === 'ar' ? 'الميزة' : 'Feature'}
                  </th>
                  {packages.map((pkg) => (
                    <th
                      key={pkg.id}
                      className={`p-4 text-center ${
                        pkg.featured ? 'bg-cyan/10 rounded-t-2xl' : ''
                      }`}
                    >
                      <span className="text-white font-semibold block mb-1">
                        {pkg.name}
                      </span>
                      {pkg.featured && (
                        <span className="badge-cyan text-xs">
                          {t('packages.mostRequested')}
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {features.map((feature, index) => (
                  <tr key={feature.key} className={index % 2 === 0 ? 'bg-dark-100/50' : ''}>
                    <td className="p-4 text-white/80 font-medium">
                      {feature.label}
                    </td>
                    {packages.map((pkg) => {
                      const status = comparisonData[activeSegment][pkg.id][index];
                      return (
                        <td
                          key={pkg.id}
                          className={`p-4 text-center ${
                            pkg.featured ? 'bg-cyan/5' : ''
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            {getFeatureIcon(status)}
                            <span className="text-xs text-white/50">
                              {getFeatureLabel(status)}
                            </span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {/* CTA Row */}
                <tr>
                  <td className="p-4"></td>
                  {packages.map((pkg) => (
                    <td
                      key={pkg.id}
                      className={`p-4 ${pkg.featured ? 'bg-cyan/5 rounded-b-2xl' : ''}`}
                    >
                      <button
                        onClick={() => handleSelectPackage(pkg.name)}
                        className={`w-full py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                          pkg.featured
                            ? 'glass-btn-primary'
                            : 'glass-btn-secondary'
                        }`}
                      >
                        {t('packages.basic.cta')}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Scroll Hint */}
          <div className="flex items-center justify-center gap-2 mt-4 text-white/50 md:hidden">
            <ChevronLeft className="w-4 h-4 animate-pulse" />
            <span className="text-sm">
              {currentLang === 'ar' ? 'اسحب للمزيد' : 'Swipe for more'}
            </span>
            <ChevronRight className="w-4 h-4 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
