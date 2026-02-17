import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getDirection } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  currentLang: string;
}

const About = ({ currentLang }: AboutProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(currentLang);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content animation
      const animateItems = contentRef.current?.querySelectorAll('.animate-item');
      if (animateItems && animateItems.length > 0) {
        gsap.fromTo(
          animateItems,
          { opacity: 0, x: direction === 'rtl' ? 30 : -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Image animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: direction === 'rtl' ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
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
  }, [direction]);

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 relative"
      dir={direction}
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            <span className="animate-item inline-block text-cyan text-sm font-medium uppercase tracking-wider mb-4">
              {t('about.label')}
            </span>
            <h2 className="animate-item text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              {t('about.title')}
            </h2>
            <p className="animate-item text-lg text-white/70 leading-relaxed">
              {t('about.description')}
            </p>

            {/* Stats */}
            <div className="animate-item mt-10 grid grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-bold text-cyan">150+</p>
                <p className="text-white/60 text-sm mt-1">
                  {currentLang === 'ar' ? 'مشروع منجز' : 'Projects Delivered'}
                </p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-bold text-cyan">98%</p>
                <p className="text-white/60 text-sm mt-1">
                  {currentLang === 'ar' ? 'رضا العملاء' : 'Client Satisfaction'}
                </p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-bold text-cyan">5+</p>
                <p className="text-white/60 text-sm mt-1">
                  {currentLang === 'ar' ? 'سنوات خبرة' : 'Years Experience'}
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="order-1 lg:order-2">
            <div className="relative">
              {/* Background Decoration */}
              <div className="absolute -inset-4 bg-gradient-to-br from-cyan/20 to-transparent rounded-3xl blur-2xl" />
              
              {/* Main Image */}
              <div className="relative glass-card overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Team working"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 glass-card p-4 max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan flex items-center justify-center">
                    <svg className="w-5 h-5 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {currentLang === 'ar' ? 'موثوقون' : 'Trusted'}
                    </p>
                    <p className="text-white/60 text-xs">
                      {currentLang === 'ar' ? 'من قبل 100+ عميل' : 'By 100+ Clients'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
