import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Palette, Code, Rocket } from 'lucide-react';
import { getDirection } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface ProcessProps {
  currentLang: string;
}

const Process = ({ currentLang }: ProcessProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(currentLang);

  const steps = [
    {
      icon: Search,
      title: t('process.steps.1.title'),
      description: t('process.steps.1.description'),
    },
    {
      icon: Palette,
      title: t('process.steps.2.title'),
      description: t('process.steps.2.description'),
    },
    {
      icon: Code,
      title: t('process.steps.3.title'),
      description: t('process.steps.3.description'),
    },
    {
      icon: Rocket,
      title: t('process.steps.4.title'),
      description: t('process.steps.4.description'),
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate steps
      const stepElements = stepsRef.current?.querySelectorAll('.process-step');
      if (stepElements) {
        gsap.fromTo(
          stepElements,
          { opacity: 0, x: direction === 'rtl' ? 30 : -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Animate line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [direction]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-20 lg:py-28 relative"
      dir={direction}
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('process.title')}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('process.subtitle')}
          </p>
        </div>

        {/* Process Steps */}
        <div ref={stepsRef} className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div
            ref={lineRef}
            className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan via-cyan to-cyan/20 origin-top hidden md:block"
            style={{
              [direction === 'rtl' ? 'right' : 'left']: '2rem',
            }}
          />

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="process-step relative flex flex-col md:flex-row gap-6 md:gap-12"
                >
                  {/* Step Number & Icon */}
                  <div className="flex items-center gap-4 md:block">
                    <div className="timeline-dot relative z-10">
                      <span className="text-lg font-bold">{index + 1}</span>
                    </div>
                    <div className="md:hidden flex-1">
                      <h3 className="text-xl font-bold text-white">{step.title}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 glass-card p-6 md:p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-cyan" />
                      </div>
                      <div>
                        <h3 className="hidden md:block text-xl font-bold text-white mb-2">
                          {step.title}
                        </h3>
                        <p className="text-white/60 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
