
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Eye, Heart, BarChart2 } from 'lucide-react';

const DashboardDemo = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const stats = [
    { label: language === 'en' ? 'Total Reach' : 'إجمالي الوصول', value: '2.4M', change: '+12.5%', icon: Eye, color: 'from-[#0094FF] to-[#00D1FF]' },
    { label: language === 'en' ? 'Engagement' : 'التفاعل', value: '156K', change: '+8.3%', icon: Heart, color: 'from-[#FF6B9D] to-[#C44569]' },
    { label: language === 'en' ? 'Followers' : 'المتابعون', value: '3.2M', change: '+15.7%', icon: Users, color: 'from-[#42FFB6] to-[#00D1FF]' },
    { label: language === 'en' ? 'Growth Rate' : 'معدل النمو', value: '18.2%', change: '+3.1%', icon: TrendingUp, color: 'from-[#FFA502] to-[#FF6348]' }
  ];

  return (
    <>
      <Helmet>
        <title>{t.dashboardDemo.title} - Markeet Scope</title>
        <meta name="description" content={t.dashboardDemo.subtitle} />
      </Helmet>

      <div className="min-h-screen py-20 bg-[#0A2540]">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.dashboardDemo.title}</h1>
            <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto">{t.dashboardDemo.subtitle}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-[#1A1F25] rounded-xl p-6 shadow-lg shadow-transparent hover:shadow-[#0094FF]/10 transition-shadow"
                style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm text-[#F8F9FA]/60 mb-2">{stat.label}</h3>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-[#42FFB6] text-sm flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {stat.change}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#1A1F25] rounded-xl p-8"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <h2 className="text-2xl font-bold mb-6">{t.dashboardDemo.timeline}</h2>
              <div className="aspect-video bg-gradient-to-br from-[#0094FF]/10 to-[#00D1FF]/10 rounded-lg flex items-center justify-center text-white/50">
                <BarChart2 className="w-16 h-16" />
                <p>محاكاة لمخطط زمني</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#1A1F25] rounded-xl p-8"
              style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
            >
              <h2 className="text-2xl font-bold mb-6">{t.dashboardDemo.performance}</h2>
              <div className="aspect-video bg-gradient-to-br from-[#42FFB6]/10 to-[#00D1FF]/10 rounded-lg flex items-center justify-center text-white/50">
                <TrendingUp className="w-16 h-16" />
                <p>محاكاة لمقاييس الأداء</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#1A1F25] rounded-xl p-8"
            style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}
          >
            <h2 className="text-2xl font-bold mb-6">{t.dashboardDemo.insights}</h2>
            <div className="aspect-[21/9] bg-gradient-to-br from-[#0094FF]/10 via-[#42FFB6]/10 to-[#00D1FF]/10 rounded-lg flex items-center justify-center text-white/50">
              <Eye className="w-16 h-16" />
              <p>محاكاة للوحة تحكم شاملة</p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default DashboardDemo;
