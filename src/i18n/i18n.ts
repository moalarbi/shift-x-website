import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import arTranslations from './locales/ar.json';
import enTranslations from './locales/en.json';

const resources = {
  ar: {
    translation: arTranslations
  },
  en: {
    translation: enTranslations
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;

export const getDirection = (lang: string) => {
  return lang === 'ar' ? 'rtl' : 'ltr';
};

export const getWhatsAppMessage = (
  lang: string,
  packageName: string,
  businessType: string,
  city: string
) => {
  const t = i18n.getResourceBundle(lang, 'translation');
  const message = t.whatsapp.message
    .replace('{package}', packageName)
    .replace('{businessType}', businessType)
    .replace('{city}', city);
  return encodeURIComponent(message);
};
