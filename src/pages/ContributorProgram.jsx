
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { DollarSign, Award, TrendingUp, Users, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ContributorProgram = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { toast } = useToast();

  const benefits = [
    {
      icon: DollarSign,
      title: language === 'en' ? 'Earn Money' : 'اكسب المال',
      description: language === 'en' ? 'Get paid for contributing valuable market data and insights' : 'احصل على أموال مقابل المساهمة ببيانات ورؤى السوق القيمة'
    },
    {
      icon: Award,
      title: language === 'en' ? 'Recognition' : 'التقدير',
      description: language === 'en' ? 'Build your reputation as a market intelligence expert' : 'بناء سمعتك كخبير في ذكاء السوق'
    },
    {
      icon: TrendingUp,
      title: language === 'en' ? 'Flexible Work' : 'عمل مرن',
      description: language === 'en' ? 'Contribute on your own schedule from anywhere' : 'ساهم وفقًا لجدولك الخاص من أي مكان'
    },
    {
      icon: Users,
      title: language === 'en' ? 'Community' : 'المجتمع',
      description: language === 'en' ? 'Join a network of market research professionals' : 'انضم إلى شبكة من محترفي أبحاث السوق'
    }
  ];

  const requirements = [
    language === 'en' ? 'Strong understanding of Sudan\'s market landscape' : 'فهم قوي لمشهد السوق السوداني',
    language === 'en' ? 'Ability to collect and verify market data' : 'القدرة على جمع والتحقق من بيانات السوق',
    language === 'en' ? 'Excellent analytical and research skills' : 'مهارات تحليلية وبحثية ممتازة',
    language === 'en' ? 'Commitment to data accuracy and quality' : 'الالتزام بدقة البيانات والجودة',
    language === 'en' ? 'Proficiency in Arabic and English' : 'إتقان اللغتين العربية والإنجليزية'
  ];

  const handleJoin = () => {
    toast({
      title: language === 'en' ? '🚧 Feature Coming Soon' : '🚧 الميزة قريباً',
      description: language === 'en' 
        ? "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
        : "هذه الميزة غير متاحة حالياً - لكن لا تقلق! يمكنك طلبها في رسالتك التالية! 🚀"
    });
  };

  return (
    <>
      <Helmet>
        <title>{t.contributorProgram.title} - Markeet Scope</title>
        <meta name="description" content={t.contributorProgram.subtitle} />
      </Helmet>

      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.contributorProgram.title}</h1>
            <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto">{t.contributorProgram.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-[#1A1F25] rounded-xl p-6"
                style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0094FF] to-[#00D1FF] flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-[#F8F9FA]/70 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#1A1F25] rounded-xl p-8"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <h2 className="text-2xl font-bold mb-6">
                {language === 'en' ? 'Requirements' : 'المتطلبات'}
              </h2>
              <ul className="space-y-4">
                {requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#42FFB6] flex-shrink-0 mt-0.5" />
                    <span className="text-[#F8F9FA]/80">{req}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-[#0094FF] to-[#00D1FF] rounded-xl p-8 flex flex-col justify-center"
            >
              <h2 className="text-2xl font-bold mb-4 text-white">
                {language === 'en' ? 'Ready to Join?' : 'هل أنت مستعد للانضمام؟'}
              </h2>
              <p className="text-white/90 mb-6">
                {language === 'en' 
                  ? 'Start earning by contributing valuable market insights to our platform'
                  : 'ابدأ في الكسب من خلال المساهمة برؤى السوق القيمة في منصتنا'}
              </p>
              <Button onClick={handleJoin} className="bg-white text-[#0094FF] hover:bg-white/90 w-full">
                {t.contributorProgram.join}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContributorProgram;
