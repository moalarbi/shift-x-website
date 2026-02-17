import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, Globe, TrendingUp } from 'lucide-react';
import { getDirection } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  currentLang: string;
}

const Services = ({ currentLang }: ServicesProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(currentLang);

  const services = [
    {
      icon: Palette,
      title: t('services.branding.title'),
      description: t('services.branding.description'),
    },
    {
      icon: Globe,
      title: t('services.website.title'),
      description: t('services.website.description'),
    },
    {
      icon: TrendingUp,
      title: t('services.ads.title'),
      description: t('services.ads.description'),
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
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

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 relative"
      dir={direction}
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('services.title')}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Service Cards */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`service-card glass-card p-8 group hover:border-cyan/30 transition-all duration-300 ${
                  index === 1 ? 'md:-mt-4 md:mb-4' : ''
                }`}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-cyan/10 flex items-center justify-center mb-6 group-hover:bg-cyan/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-cyan" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {service.description}
                </p>

                {/* Decorative Line */}
                <div className="mt-6 h-1 w-12 bg-cyan/30 rounded-full group-hover:w-full group-hover:bg-cyan transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
