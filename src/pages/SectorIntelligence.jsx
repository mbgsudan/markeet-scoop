
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { TrendingUp, Award, BarChart3 } from 'lucide-react';
import { CardSkeleton } from '@/components/Skeletons';

const SectorIntelligence = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const sectors = [
    { name: 'Telecom', marketShare: '35%', growth: '+15.2%', topBrands: ['Zain', 'MTN', 'Sudani'], color: 'from-[#0094FF] to-[#00D1FF]' },
    { name: 'Banks', marketShare: '28%', growth: '+8.7%', topBrands: ['Bank of Khartoum', 'Omdurman National', 'Faisal Islamic'], color: 'from-[#42FFB6] to-[#00D1FF]' },
    { name: 'Food', marketShare: '12%', growth: '+11.3%', topBrands: ['Coca-Cola', 'Pepsi', 'Sayga'], color: 'from-[#FF6B9D] to-[#C44569]' },
    { name: 'Education', marketShare: '5%', growth: '+4.2%', topBrands: ['Sudan University', 'U of Khartoum'], color: 'from-[#FFA502] to-[#FF6348]' },
    { name: 'E-commerce', marketShare: '8%', growth: '+22.4%', topBrands: ['Souq Sudan', 'Alsouq'], color: 'from-[#A55EEA] to-[#8854D0]' },
    { name: 'Retail', marketShare: '7%', growth: '+6.5%', topBrands: ['Afra Mall', 'Al Waha'], color: 'from-[#0094FF] to-[#42FFB6]' },
  ];

  return (
    <>
      <Helmet>
        <title>{t.sector.title} - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 md:mb-12">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 text-white">{t.sector.title}</h1>
          <p className="text-base md:text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto px-4">{t.sector.subtitle}</p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {loading 
            ? Array(6).fill(0).map((_, i) => <CardSkeleton key={i} />)
            : sectors.map((sector, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className="bg-[#1A1F25] rounded-xl p-5 md:p-6 shadow-lg border border-white/5 hover:border-[#42FFB6]/30 transition-all"
            >
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br ${sector.color} flex items-center justify-center mb-4`}>
                <BarChart3 className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-4 text-white">{sector.name}</h3>
              <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4">
                <div className="bg-[#0A2540] rounded-lg p-3"><div className="text-xs text-[#F8F9FA]/60 mb-1">{t.sector.marketShare}</div><div className="text-base md:text-lg font-bold text-[#42FFB6]">{sector.marketShare}</div></div>
                <div className="bg-[#0A2540] rounded-lg p-3"><div className="text-xs text-[#F8F9FA]/60 mb-1">{t.sector.trend}</div><div className="text-base md:text-lg font-bold text-[#0094FF] flex items-center gap-1"><TrendingUp className="w-4 h-4" />{sector.growth}</div></div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3"><Award className="w-4 h-4 text-[#42FFB6]" /><span className="text-sm font-medium text-white">{t.sector.topCompanies}</span></div>
                <div className="space-y-2">
                  {sector.topBrands.map((brand, idx) => (<div key={idx} className="flex items-center gap-2 text-sm text-[#F8F9FA]/70"><span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#0094FF]/20 to-[#00D1FF]/20 flex items-center justify-center text-xs text-white">{idx + 1}</span>{brand}</div>))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SectorIntelligence;
