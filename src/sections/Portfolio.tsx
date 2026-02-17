import { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getDirection } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioProps {
  currentLang: string;
}

const Portfolio = ({ currentLang }: PortfolioProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(currentLang);

  const projects = [
    {
      id: 1,
      title: t('portfolio.projects.1.title'),
      description: t('portfolio.projects.1.description'),
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      aspectRatio: '16/9',
    },
    {
      id: 2,
      title: t('portfolio.projects.2.title'),
      description: t('portfolio.projects.2.description'),
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=1000&fit=crop',
      aspectRatio: '4/5',
    },
    {
      id: 3,
      title: t('portfolio.projects.3.title'),
      description: t('portfolio.projects.3.description'),
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop',
      aspectRatio: '16/9',
    },
    {
      id: 4,
      title: t('portfolio.projects.1.title'),
      description: t('portfolio.projects.1.description'),
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop',
      aspectRatio: '16/9',
    },
    {
      id: 5,
      title: t('portfolio.projects.2.title'),
      description: t('portfolio.projects.2.description'),
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=1000&fit=crop',
      aspectRatio: '4/5',
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      direction: direction === 'rtl' ? 'rtl' : 'ltr',
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="py-20 lg:py-28 relative overflow-hidden"
      dir={direction}
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              {t('portfolio.title')}
            </h2>
            <p className="text-lg text-white/60 max-w-xl">
              {t('portfolio.subtitle')}
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-cyan/50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:border-cyan/50 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex-shrink-0 w-[85%] sm:w-[60%] lg:w-[40%]"
              >
                <div className="portfolio-card group cursor-pointer">
                  {/* Image */}
                  <div
                    className="relative overflow-hidden rounded-3xl"
                    style={{ aspectRatio: project.aspectRatio }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Overlay */}
                    <div className="portfolio-overlay" />
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {project.title}
                      </h3>
                      <p className="text-white/60 text-sm">
                        {project.description}
                      </p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Swipe Hint for Mobile */}
        <div className="flex items-center justify-center gap-2 mt-6 text-white/50 md:hidden">
          <ChevronLeft className="w-4 h-4 animate-pulse" />
          <span className="text-sm">
            {currentLang === 'ar' ? 'اسحب للتنقل' : 'Swipe to navigate'}
          </span>
          <ChevronRight className="w-4 h-4 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
