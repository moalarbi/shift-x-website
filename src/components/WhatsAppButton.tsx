import { useTranslation } from 'react-i18next';
import { MessageCircle } from 'lucide-react';
import { getDirection } from '@/i18n/i18n';

interface WhatsAppButtonProps {
  currentLang: string;
  packageName?: string;
  businessType?: string;
  city?: string;
}

const WhatsAppButton = ({ 
  currentLang, 
  packageName = '', 
  businessType = '', 
  city = '' 
}: WhatsAppButtonProps) => {
  const { t } = useTranslation();
  const direction = getDirection(currentLang);

  const getMessage = () => {
    if (packageName && businessType && city) {
      return t('whatsapp.message')
        .replace('{package}', packageName)
        .replace('{businessType}', businessType)
        .replace('{city}', city);
    }
    return currentLang === 'ar' 
      ? 'مرحباً، أرغب في الاستفسار عن خدماتكم'
      : 'Hello, I would like to inquire about your services';
  };

  const whatsappUrl = `https://wa.me/966537311886?text=${encodeURIComponent(getMessage())}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      style={{
        [direction === 'rtl' ? 'left' : 'right']: '24px',
      }}
      dir={direction}
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">
        {currentLang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
      </span>
    </a>
  );
};

export default WhatsAppButton;
