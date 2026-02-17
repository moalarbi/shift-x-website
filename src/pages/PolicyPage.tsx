import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { getDirection } from '@/i18n/i18n';

type PolicyType = 'terms' | 'privacy' | 'refund' | 'sla';

interface PolicyPageProps {
  currentLang: string;
  policyType: PolicyType;
  onBack: () => void;
}

const PolicyPage = ({ currentLang, policyType, onBack }: PolicyPageProps) => {
  const { t } = useTranslation();
  const direction = getDirection(currentLang);

  const policyData = {
    terms: {
      title: t('policies.terms.title'),
      lastUpdated: t('policies.terms.lastUpdated'),
      sections: [
        {
          title: t('policies.terms.sections.scope.title'),
          content: t('policies.terms.sections.scope.content'),
        },
        {
          title: t('policies.terms.sections.deliverables.title'),
          content: t('policies.terms.sections.deliverables.content'),
        },
        {
          title: t('policies.terms.sections.timelines.title'),
          content: t('policies.terms.sections.timelines.content'),
        },
        {
          title: t('policies.terms.sections.payments.title'),
          content: t('policies.terms.sections.payments.content'),
        },
        {
          title: t('policies.terms.sections.revisions.title'),
          content: t('policies.terms.sections.revisions.content'),
        },
      ],
    },
    privacy: {
      title: t('policies.privacy.title'),
      lastUpdated: t('policies.privacy.lastUpdated'),
      sections: [
        {
          title: t('policies.privacy.sections.collection.title'),
          content: t('policies.privacy.sections.collection.content'),
        },
        {
          title: t('policies.privacy.sections.usage.title'),
          content: t('policies.privacy.sections.usage.content'),
        },
        {
          title: t('policies.privacy.sections.protection.title'),
          content: t('policies.privacy.sections.protection.content'),
        },
        {
          title: t('policies.privacy.sections.retention.title'),
          content: t('policies.privacy.sections.retention.content'),
        },
      ],
    },
    refund: {
      title: t('policies.refund.title'),
      lastUpdated: t('policies.refund.lastUpdated'),
      sections: [
        {
          title: t('policies.refund.sections.general.title'),
          content: t('policies.refund.sections.general.content'),
        },
        {
          title: t('policies.refund.sections.conditions.title'),
          content: t('policies.refund.sections.conditions.content'),
        },
        {
          title: t('policies.refund.sections.process.title'),
          content: t('policies.refund.sections.process.content'),
        },
      ],
    },
    sla: {
      title: t('policies.sla.title'),
      lastUpdated: t('policies.sla.lastUpdated'),
      sections: [
        {
          title: t('policies.sla.sections.availability.title'),
          content: t('policies.sla.sections.availability.content'),
        },
        {
          title: t('policies.sla.sections.support.title'),
          content: t('policies.sla.sections.support.content'),
        },
        {
          title: t('policies.sla.sections.maintenance.title'),
          content: t('policies.sla.sections.maintenance.content'),
        },
        {
          title: t('policies.sla.sections.performance.title'),
          content: t('policies.sla.sections.performance.content'),
        },
      ],
    },
  };

  const policy = policyData[policyType];

  return (
    <div className="min-h-screen bg-dark pt-24 pb-12" dir={direction}>
      <div className="section-container max-w-4xl">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-cyan transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{currentLang === 'ar' ? 'العودة' : 'Back'}</span>
        </button>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {policy.title}
          </h1>
          <p className="text-white/50 text-sm">
            {policy.lastUpdated}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10">
          {policy.sections.map((section, index) => (
            <div key={index} className="policy-section">
              <h2 className="text-xl font-bold text-cyan mb-4">
                {section.title}
              </h2>
              <p className="text-white/70 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 glass-card p-8 text-center">
          <h3 className="text-xl font-bold text-white mb-4">
            {currentLang === 'ar' ? 'هل لديك أسئلة؟' : 'Have Questions?'}
          </h3>
          <p className="text-white/60 mb-6">
            {currentLang === 'ar' 
              ? 'تواصل معنا للحصول على مزيد من المعلومات'
              : 'Contact us for more information'}
          </p>
          <a
            href="https://wa.me/966537311886"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-btn-primary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {currentLang === 'ar' ? 'تواصل عبر واتساب' : 'Contact via WhatsApp'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default PolicyPage;
