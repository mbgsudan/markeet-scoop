
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { TrendingUp, Smartphone, Users, BarChart2 } from 'lucide-react';

const DigitalTrends = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const platforms = [
    { name: 'Facebook', users: '4.2M', growth: '+8.5%', color: 'from-[#1877F2] to-[#0C63D4]' },
    { name: 'Instagram', users: '2.8M', growth: '+15.2%', color: 'from-[#E4405F] to-[#C13584]' },
    { name: 'Twitter', users: '1.5M', growth: '+6.3%', color: 'from-[#1DA1F2] to-[#0C85D0]' },
    { name: 'TikTok', users: '3.1M', growth: '+32.7%', color: 'from-[#FF0050] to-[#00F2EA]' },
    { name: 'LinkedIn', users: '850K', growth: '+12.1%', color: 'from-[#0077B5] to-[#005582]' },
    { name: 'YouTube', users: '3.9M', growth: '+10.4%', color: 'from-[#FF0000] to-[#CC0000]' }
  ];

  const trendingTopics = [
    { topic: language === 'en' ? 'Digital Payments' : 'المدفوعات الرقمية', mentions: '125K', trend: '+45%' },
    { topic: language === 'en' ? '5G Technology' : 'تقنية 5G', mentions: '98K', trend: '+38%' },
    { topic: language === 'en' ? 'E-commerce' : 'التجارة الإلكترونية', mentions: '156K', trend: '+52%' },
    { topic: language === 'en' ? 'Mobile Banking' : 'الخدمات المصرفية عبر الهاتف', mentions: '87K', trend: '+29%' },
    { topic: language === 'en' ? 'Social Media Marketing' : 'التسويق عبر وسائل التواصل', mentions: '142K', trend: '+41%' }
  ];

  const demographics = [
    { age: '18-24', percentage: '32%', color: 'from-[#0094FF] to-[#00D1FF]' },
    { age: '25-34', percentage: '28%', color: 'from-[#42FFB6] to-[#00D1FF]' },
    { age: '35-44', percentage: '22%', color: 'from-[#FFA502] to-[#FF6348]' },
    { age: '45-54', percentage: '12%', color: 'from-[#FF6B9D] to-[#C44569]' },
    { age: '55+', percentage: '6%', color: 'from-[#A55EEA] to-[#8854D0]' }
  ];

  return (
    <>
      <Helmet>
        <title>{t.digitalTrends.title} - Markeet Scope</title>
        <meta name="description" content={t.digitalTrends.subtitle} />
      </Helmet>

      <div className="min-h-screen py-20 bg-[#0A2540]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.digitalTrends.title}</h1>
            <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto">{t.digitalTrends.subtitle}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#1A1F25] rounded-xl p-8 mb-12"
            style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
          >
            <h2 className="text-2xl font-bold mb-6">{t.digitalTrends.platforms}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {platforms.map((platform, index) => (
                <div key={index} className="bg-[#0A2540] rounded-lg p-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${platform.color} flex items-center justify-center mb-4`}>
                    <Smartphone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{platform.name}</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-[#42FFB6]">{platform.users}</div>
                      <div className="text-xs text-[#F8F9FA]/60">{language === 'en' ? 'Active Users' : 'مستخدمون نشطون'}</div>
                    </div>
                    <div className="text-right rtl:text-left">
                      <div className="text-lg font-semibold text-[#0094FF] flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {platform.growth}
                      </div>
                      <div className="text-xs text-[#F8F9FA]/60">{language === 'en' ? 'Growth' : 'النمو'}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#1A1F25] rounded-xl p-8"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <h2 className="text-2xl font-bold mb-6">{t.digitalTrends.trending}</h2>
              <div className="space-y-4">
                {trendingTopics.map((item, index) => (
                  <div key={index} className="bg-[#0A2540] rounded-lg p-4 flex items-center justify-between hover:bg-[#0A2540]/80 transition-colors">
                    <div className="flex items-center gap-4"><div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0094FF] to-[#00D1FF] flex items-center justify-center font-bold">{index + 1}</div><div><h3 className="font-semibold">{item.topic}</h3><p className="text-sm text-[#F8F9FA]/60">{item.mentions} {language === 'en' ? 'mentions' : 'إشارة'}</p></div></div>
                    <div className="flex items-center gap-2 text-[#42FFB6]"><TrendingUp className="w-5 h-5" /><span className="font-semibold">{item.trend}</span></div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#1A1F25] rounded-xl p-8"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <h2 className="text-2xl font-bold mb-6">{t.digitalTrends.demographics}</h2>
              <div className="space-y-4">
                {demographics.map((demo, index) => (
                  <div key={index}><div className="flex items-center justify-between mb-2"><span className="font-medium">{demo.age} {language === 'en' ? 'years' : 'سنة'}</span><span className="text-[#42FFB6] font-semibold">{demo.percentage}</span></div><div className="w-full bg-white/5 rounded-full h-3"><div className={`h-3 rounded-full bg-gradient-to-r ${demo.color}`} style={{ width: demo.percentage }}></div></div></div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DigitalTrends;
