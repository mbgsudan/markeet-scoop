
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PricingCard = ({ plan }) => {
  const { language } = useLanguage();
  const isPopular = plan.isPopular;

  return (
    <div className={`
      relative flex flex-col p-8 rounded-3xl transition-transform duration-300 hover:-translate-y-2
      ${isPopular 
        ? 'bg-[#0F2439] border-2 border-[#3EC7E0] shadow-2xl shadow-[#3EC7E0]/10 z-10' 
        : 'bg-[#071421] border border-[#1E3A5F]'}
    `}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#3EC7E0] to-[#2EA3F2] text-white px-6 py-1 rounded-full text-sm font-bold shadow-lg">
          {language === 'en' ? 'Most Popular' : 'الأكثر انتشاراً'}
        </div>
      )}

      <div className="mb-6">
        <h3 className={`text-2xl font-bold mb-2 ${isPopular ? 'text-[#3EC7E0]' : 'text-white'}`}>
          {plan.name}
        </h3>
        <p className="text-gray-400 text-sm min-h-[40px]">{plan.desc}</p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline">
          <span className="text-4xl font-bold text-white">{plan.price}</span>
          {plan.price !== 'Custom' && <span className="text-gray-500 ml-2 text-sm">/mo</span>}
        </div>
      </div>

      <Link to="/signup" className="mb-8">
        <button className={`
          w-full py-4 rounded-xl font-bold text-sm transition-all duration-300
          ${isPopular 
            ? 'bg-gradient-to-r from-[#3EC7E0] to-[#2EA3F2] text-white hover:shadow-lg hover:shadow-[#3EC7E0]/30 hover:brightness-110 transform hover:scale-[1.02]' 
            : 'bg-transparent border border-[#2EA3F2] text-[#2EA3F2] hover:bg-[#2EA3F2]/10'}
        `}>
          {plan.cta}
        </button>
      </Link>

      <div className="space-y-4 flex-1">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
          {language === 'en' ? 'Features' : 'المميزات'}
        </p>
        {plan.features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3EC7E0] flex-shrink-0" />
            <span className="text-gray-300 text-sm font-medium">{feature}</span>
          </div>
        ))}
        {plan.missing?.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3 opacity-40">
            <X className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <span className="text-gray-500 text-sm">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingCard;
