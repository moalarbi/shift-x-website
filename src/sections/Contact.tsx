import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MessageCircle, Send, Check } from 'lucide-react';
import { getDirection, getWhatsAppMessage } from '@/i18n/i18n';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  currentLang: string;
}

const Contact = ({ currentLang }: ContactProps) => {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const direction = getDirection(currentLang);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    city: '',
    package: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const cities = [
    { value: 'riyadh', label: t('cities.riyadh') },
    { value: 'jeddah', label: t('cities.jeddah') },
    { value: 'dammam', label: t('cities.dammam') },
    { value: 'khobar', label: t('cities.khobar') },
    { value: 'makkah', label: t('cities.makkah') },
    { value: 'madinah', label: t('cities.madinah') },
    { value: 'other', label: t('cities.other') },
  ];

  const packages = [
    { value: 'basic', label: t('packages.basic.name') },
    { value: 'complete', label: t('packages.complete.name') },
    { value: 'advanced', label: t('packages.advanced.name') },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: direction === 'rtl' ? 30 : -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );

      gsap.fromTo(
        infoRef.current,
        { opacity: 0, x: direction === 'rtl' ? -30 : 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [direction]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send to WhatsApp
    const packageName = packages.find(p => p.value === formData.package)?.label || '';
    const cityName = cities.find(c => c.value === formData.city)?.label || '';
    const message = getWhatsAppMessage(currentLang, packageName, formData.businessType, cityName);
    const whatsappUrl = `https://wa.me/966537311886?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-20 lg:py-28 relative"
      dir={direction}
    >
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-cyan/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass-card p-8"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="sm:col-span-2">
                <label className="block text-white/70 text-sm mb-2">
                  {t('contact.form.name')}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                  placeholder={currentLang === 'ar' ? 'اسمك الكامل' : 'Your full name'}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  {t('contact.form.email')}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                  placeholder="email@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  {t('contact.form.phone')}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                  placeholder="+966 5X XXX XXXX"
                />
              </div>

              {/* Business Type */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  {t('contact.form.businessType')}
                </label>
                <input
                  type="text"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                  placeholder={currentLang === 'ar' ? 'نوع نشاطك' : 'Your business type'}
                />
              </div>

              {/* City */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  {t('contact.form.city')}
                </label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                >
                  <option value="">{t('contact.form.selectCity')}</option>
                  {cities.map((city) => (
                    <option key={city.value} value={city.value}>
                      {city.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Package */}
              <div className="sm:col-span-2">
                <label className="block text-white/70 text-sm mb-2">
                  {t('contact.form.package')}
                </label>
                <select
                  name="package"
                  value={formData.package}
                  onChange={handleChange}
                  required
                  className="input-glass w-full"
                >
                  <option value="">{t('contact.form.selectPackage')}</option>
                  {packages.map((pkg) => (
                    <option key={pkg.value} value={pkg.value}>
                      {pkg.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label className="block text-white/70 text-sm mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="input-glass w-full resize-none"
                  placeholder={currentLang === 'ar' ? 'أخبرنا أكثر عن مشروعك...' : 'Tell us more about your project...'}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="glass-btn-primary w-full mt-8 flex items-center justify-center gap-2"
            >
              {isSubmitted ? (
                <>
                  <Check className="w-5 h-5" />
                  {currentLang === 'ar' ? 'تم الإرسال!' : 'Sent!'}
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  {t('contact.form.submit')}
                </>
              )}
            </button>
          </form>

          {/* Contact Info */}
          <div ref={infoRef} className="flex flex-col justify-center">
            <div className="space-y-8">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {t('contact.info.phone')}
                  </h4>
                  <a
                    href="tel:+966537311886"
                    className="text-white/60 hover:text-cyan transition-colors"
                  >
                    +966 53 731 1886
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-cyan" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {t('contact.info.email')}
                  </h4>
                  <a
                    href="mailto:hello@shiftx.sa"
                    className="text-white/60 hover:text-cyan transition-colors"
                  >
                    hello@shiftx.sa
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {t('contact.info.whatsapp')}
                  </h4>
                  <a
                    href="https://wa.me/966537311886"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-green-500 transition-colors"
                  >
                    +966 53 731 1886
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="mt-12 glass-card p-6">
              <h4 className="text-white font-semibold mb-4">
                {currentLang === 'ar' ? 'ساعات العمل' : 'Working Hours'}
              </h4>
              <div className="space-y-2 text-white/60">
                <div className="flex justify-between">
                  <span>{currentLang === 'ar' ? 'الأحد - الخميس' : 'Sunday - Thursday'}</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>{currentLang === 'ar' ? 'الجمعة - السبت' : 'Friday - Saturday'}</span>
                  <span>{currentLang === 'ar' ? 'مغلق' : 'Closed'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
