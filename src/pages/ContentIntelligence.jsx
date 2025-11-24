
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Eye, Heart, MessageCircle, BarChart2 } from 'lucide-react';
import { CardSkeleton, ChartSkeleton } from '@/components/Skeletons';

const ContentIntelligence = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const contentPosts = [
    {
      id: 1,
      brand: 'Zain Sudan',
      content: language === 'en' ? 'New 5G network launch announcement' : 'إعلان إطلاق شبكة 5G الجديدة',
      score: 92,
      engagement: '45.2K',
      reach: '850K',
      virality: 'High',
      sentiment: 'Positive'
    },
    {
      id: 2,
      brand: 'MTN Sudan',
      content: language === 'en' ? 'Youth package promotional campaign' : 'حملة ترويجية لباقة الشباب',
      score: 88,
      engagement: '38.7K',
      reach: '720K',
      virality: 'High',
      sentiment: 'Positive'
    },
  ];

  const metrics = [
    { label: t.contentIntelligence.score, value: '85', icon: Zap, color: 'text-[#42FFB6]' },
    { label: t.contentIntelligence.engagement, value: '137K', icon: Heart, color: 'text-[#FF6B9D]' },
    { label: t.contentIntelligence.reach, value: '2.67M', icon: Eye, color: 'text-[#0094FF]' },
    { label: t.contentIntelligence.virality, value: 'High', icon: TrendingUp, color: 'text-[#FFA502]' }
  ];

  return (
    <>
      <Helmet>
        <title>{t.contentIntelligence.title} - Markeet Scope</title>
        <meta name="description" content={t.contentIntelligence.subtitle} />
      </Helmet>

      <div className="min-h-screen pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 text-white">{t.contentIntelligence.title}</h1>
          <p className="text-base md:text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto px-4">{t.contentIntelligence.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
          {loading 
            ? Array(4).fill(0).map((_, i) => <CardSkeleton key={i} />)
            : metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="bg-[#1A1F25] rounded-xl p-5 md:p-6 shadow-lg shadow-transparent hover:shadow-[#0094FF]/10 transition-shadow border border-white/5"
            >
              <div className="flex items-center justify-between mb-4">
                <metric.icon className={`w-6 h-6 md:w-8 md:h-8 ${metric.color}`} />
                <span className={`text-2xl md:text-3xl font-bold ${metric.color}`}>{metric.value}</span>
              </div>
              <h3 className="text-sm text-[#F8F9FA]/60">{metric.label}</h3>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#1A1F25] rounded-xl p-4 md:p-8 mb-8 md:mb-12 border border-white/5"
        >
          <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-white">{language === 'en' ? 'Top Performing Content' : 'المحتوى الأفضل أداءً'}</h2>
          <div className="space-y-4">
            {loading 
              ? Array(2).fill(0).map((_, i) => <div key={i} className="h-24 bg-white/5 rounded-lg animate-pulse"></div>)
              : contentPosts.map((post) => (
              <div key={post.id} className="bg-[#0A2540] rounded-lg p-4 sm:p-6 hover:bg-[#0A2540]/80 transition-colors">
                <div className="grid sm:grid-cols-[1fr_auto] gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                      <span className="font-semibold text-base md:text-lg text-white">{post.brand}</span>
                      <span className={`px-2 md:px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold ${ post.score >= 90 ? 'bg-[#42FFB6]/20 text-[#42FFB6]' : post.score >= 80 ? 'bg-[#0094FF]/20 text-[#0094FF]' : 'bg-yellow-400/20 text-yellow-400' }`}>
                        {t.contentIntelligence.score}: {post.score}
                      </span>
                    </div>
                    <p className="text-sm md:text-base text-[#F8F9FA]/70">{post.content}</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 pt-4 sm:pt-0 border-t sm:border-none border-white/10">
                    <div className="text-center"><p className="font-bold text-white text-sm md:text-base">{post.engagement}</p><p className="text-[10px] md:text-xs text-white/60">{t.contentIntelligence.engagement}</p></div>
                    <div className="text-center"><p className="font-bold text-white text-sm md:text-base">{post.reach}</p><p className="text-[10px] md:text-xs text-white/60">{t.contentIntelligence.reach}</p></div>
                    <div className="text-center"><p className="font-bold text-white text-sm md:text-base">{post.virality}</p><p className="text-[10px] md:text-xs text-white/60">{t.contentIntelligence.virality}</p></div>
                    <div className="text-center"><p className="font-bold text-white text-sm md:text-base">{post.sentiment}</p><p className="text-[10px] md:text-xs text-white/60">{t.contentIntelligence.sentiment}</p></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-4 md:gap-8">
          {loading ? <ChartSkeleton /> : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#1A1F25] rounded-xl p-4 md:p-8 border border-white/5"
            >
              <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">{language === 'en' ? 'Content Performance Trends' : 'اتجاهات أداء المحتوى'}</h3>
              <div className="aspect-video bg-gradient-to-br from-[#0094FF]/10 to-[#00D1FF]/10 rounded-lg flex items-center justify-center text-white/50">
                <BarChart2 className="w-12 h-12 md:w-16 md:h-16" />
                <p className="text-sm md:text-base ml-2">محاكاة لمخطط الأداء</p>
              </div>
            </motion.div>
          )}
          {loading ? <ChartSkeleton /> : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-[#1A1F25] rounded-xl p-4 md:p-8 border border-white/5"
            >
              <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">{language === 'en' ? 'Sentiment Analysis' : 'تحليل المشاعر'}</h3>
              <div className="aspect-video bg-gradient-to-br from-[#42FFB6]/10 to-[#00D1FF]/10 rounded-lg flex items-center justify-center text-white/50">
                <MessageCircle className="w-12 h-12 md:w-16 md:h-16" />
                <p className="text-sm md:text-base ml-2">محاكاة لتحليل المشاعر</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default ContentIntelligence;
