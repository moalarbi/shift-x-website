import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, Store, Building2 } from 'lucide-react';
import { getDirection } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface SegmentsProps {
  currentLang: string;
  onSegmentSelect?: (segment: string) => void;
}

const Segments = ({ currentLang, onSegmentSelect }: SegmentsProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(currentLang);

  const segments = [
    {
      id: 'entrepreneurs',
      icon: Rocket,
      title: t('segments.entrepreneurs.title'),
      description: t('segments.entrepreneurs.description'),
    },
    {
      id: 'existingStores',
      icon: Store,
      title: t('segments.existingStores.title'),
      description: t('segments.existingStores.description'),
    },
    {
      id: 'b2b',
      icon: Building2,
      title: t('segments.b2b.title'),
      description: t('segments.b2b.description'),
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.segment-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 relative"
      dir={direction}
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('segments.title')}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('segments.subtitle')}
          </p>
        </div>

        {/* Segment Cards */}
        <div
          ref={cardsRef}
          className="flex flex-col md:grid md:grid-cols-3 gap-5 md:gap-6 lg:gap-8"
        >
          {segments.map((segment) => {
            const Icon = segment.icon;
            return (
              <button
                key={segment.id}
                onClick={() => onSegmentSelect?.(segment.id)}
                className="segment-card glass-card p-6 md:p-8 text-left group hover:border-cyan/50 transition-all duration-300 w-full"
              >
                {/* Icon */}
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mb-4 md:mb-6 group-hover:bg-cyan/20 transition-colors">
                  <Icon className="w-7 h-7 md:w-8 md:h-8 text-cyan" />
                </div>

                {/* Content */}
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3 group-hover:text-cyan transition-colors">
                  {segment.title}
                </h3>
                <p className="text-white/60 text-sm md:text-base leading-relaxed">
                  {segment.description}
                </p>

                {/* Hover Indicator */}
                <div className="mt-4 md:mt-6 flex items-center gap-2 text-cyan opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">
                    {currentLang === 'ar' ? 'اختر' : 'Select'}
                  </span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={direction === 'rtl' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
                    />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Segments;
