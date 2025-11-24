
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Users, TrendingUp, Award, Zap, Shield } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AgenciesProgram = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { toast } = useToast();

  const benefits = [
    {
      icon: Users,
      title: language === 'en' ? 'White Label Solutions' : 'حلول العلامة البيضاء',
      description: language === 'en' ? 'Rebrand our platform with your agency identity' : 'أعد تسمية منصتنا بهوية وكالتك'
    },
    {
      icon: TrendingUp,
      title: language === 'en' ? 'Revenue Sharing' : 'مشاركة الإيرادات',
      description: language === 'en' ? 'Earn up to 30% commission on client subscriptions' : 'احصل على عمولة تصل إلى 30٪ على اشتراكات العملاء'
    },
    {
      icon: Award,
      title: language === 'en' ? 'Priority Support' : 'دعم ذو أولوية',
      description: language === 'en' ? 'Dedicated account manager for your agency' : 'مدير حساب مخصص لوكالتك'
    },
    {
      icon: Zap,
      title: language === 'en' ? 'API Access' : 'الوصول إلى API',
      description: language === 'en' ? 'Full API integration for custom solutions' : 'تكامل API كامل للحلول المخصصة'
    },
    {
      icon: Shield,
      title: language === 'en' ? 'Training & Resources' : 'التدريب والموارد',
      description: language === 'en' ? 'Comprehensive training materials and support' : 'مواد تدريبية شاملة ودعم'
    },
    {
      icon: CheckCircle2,
      title: language === 'en' ? 'Early Access' : 'وصول مبكر',
      description: language === 'en' ? 'Get early access to new features and tools.' : 'احصل على وصول مبكر للميزات والأدوات الجديدة.'
    }
  ];

  const tiers = [
    {
      name: language === 'en' ? 'Partner' : 'شريك',
      clients: '1-10',
      commission: '20%',
      features: [
        language === 'en' ? 'White label access' : 'الوصول إلى العلامة البيضاء',
        language === 'en' ? 'Email support' : 'دعم البريد الإلكتروني',
        language === 'en' ? 'Monthly reports' : 'تقارير شهرية'
      ]
    },
    {
      name: language === 'en' ? 'Premium Partner' : 'شريك متميز',
      clients: '11-50',
      commission: '25%',
      features: [
        language === 'en' ? 'All Partner features' : 'جميع ميزات الشريك',
        language === 'en' ? 'Priority support' : 'دعم ذو أولوية',
        language === 'en' ? 'API access' : 'الوصول إلى API',
        language === 'en' ? 'Custom branding' : 'علامة تجارية مخصصة'
      ]
    },
    {
      name: language === 'en' ? 'Elite Partner' : 'شريك نخبة',
      clients: '50+',
      commission: '30%',
      features: [
        language === 'en' ? 'All Premium features' : 'جميع الميزات المتميزة',
        language === 'en' ? 'Dedicated account manager' : 'مدير حساب مخصص',
        language === 'en' ? 'Custom development' : 'تطوير مخصص',
        language === 'en' ? 'Co-marketing opportunities' : 'فرص التسويق المشترك'
      ]
    }
  ];

  const handleApply = () => {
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
        <title>{t.agenciesProgram.title} - Markeet Scope</title>
        <meta name="description" content={t.agenciesProgram.subtitle} />
      </Helmet>

      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.agenciesProgram.title}</h1>
            <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto">{t.agenciesProgram.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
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
                <p className="text-[#F8F9FA]/70">{benefit.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-center mb-8">{t.agenciesProgram.benefits}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {tiers.map((tier, index) => (
                <div
                  key={index}
                  className={`bg-[#1A1F25] rounded-xl p-8 border ${
                    index === 1 ? 'border-[#42FFB6] shadow-lg shadow-[#42FFB6]/20' : ''
                  }`}
                  style={{ border: index !== 1 ? '1px solid rgba(255, 255, 255, 0.08)' : '' }}
                >
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-[#F8F9FA]/60 mb-4">{tier.clients} {language === 'en' ? 'clients' : 'عميل'}</p>
                  <div className="text-4xl font-bold text-[#42FFB6] mb-6">{tier.commission}</div>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#42FFB6] flex-shrink-0 mt-0.5" />
                        <span className="text-[#F8F9FA]/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={handleApply}
                    className={`w-full text-white ${
                      index === 1 
                        ? 'bg-gradient-to-r from-[#0094FF] to-[#00D1FF]' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    {t.agenciesProgram.apply}
                  </Button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AgenciesProgram;
