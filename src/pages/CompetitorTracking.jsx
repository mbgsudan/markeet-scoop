
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';
import { TableRowSkeleton, ChartSkeleton } from '@/components/Skeletons';

const CompetitorTracking = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const competitors = [
    { name: 'Zain Sudan', logo: '🔵', followers: '1.2M', posts: '2,450', engagementRate: '4.8%', monthlyGrowth: '+12.5%', trend: 'up' },
    { name: 'MTN Sudan', logo: '🟡', followers: '980K', posts: '2,120', engagementRate: '4.2%', monthlyGrowth: '+8.3%', trend: 'up' },
    { name: 'Sudani', logo: '🟢', followers: '850K', posts: '1,890', engagementRate: '3.9%', monthlyGrowth: '+6.7%', trend: 'up' },
    { name: 'Bank of Khartoum', logo: '🔴', followers: '450K', posts: '1,230', engagementRate: '3.2%', monthlyGrowth: '-2.1%', trend: 'down' },
  ];

  return (
    <>
      <Helmet>
        <title>{t.competitor.title} - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 md:mb-12">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 text-white">{t.competitor.title}</h1>
          <p className="text-base md:text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto px-4">{t.competitor.subtitle}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#1A1F25] rounded-xl p-4 md:p-8 mb-8 md:mb-12 border border-white/5">
          <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-white">{t.competitor.comparison}</h2>
          <div className="overflow-x-auto -mx-4 md:mx-0 px-4 md:px-0">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left rtl:text-right py-3 md:py-4 px-2 md:px-4 text-[#F8F9FA]/70 font-medium whitespace-nowrap sticky left-0 bg-[#1A1F25] z-10">Brand</th>
                  <th className="text-left rtl:text-right py-3 md:py-4 px-2 md:px-4 text-[#F8F9FA]/70 font-medium whitespace-nowrap">Followers</th>
                  <th className="text-left rtl:text-right py-3 md:py-4 px-2 md:px-4 text-[#F8F9FA]/70 font-medium whitespace-nowrap">Posts</th>
                  <th className="text-left rtl:text-right py-3 md:py-4 px-2 md:px-4 text-[#F8F9FA]/70 font-medium whitespace-nowrap">Engagement</th>
                  <th className="text-left rtl:text-right py-3 md:py-4 px-2 md:px-4 text-[#F8F9FA]/70 font-medium whitespace-nowrap">Growth</th>
                </tr>
              </thead>
              <tbody>
                {loading 
                  ? Array(4).fill(0).map((_, i) => (
                      <tr key={i}><td colSpan="5"><TableRowSkeleton /></td></tr>
                    ))
                  : competitors.map((competitor, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 md:py-4 px-2 md:px-4 sticky left-0 bg-[#1A1F25] z-10 border-r border-white/5 md:border-none group-hover:bg-[#252b33]">
                      <div className="flex items-center gap-2 md:gap-3">
                        <span className="text-xl md:text-2xl">{competitor.logo}</span>
                        <span className="font-medium text-white text-sm md:text-base">{competitor.name}</span>
                      </div>
                    </td>
                    <td className="py-3 md:py-4 px-2 md:px-4 text-[#F8F9FA]/80 text-sm md:text-base">{competitor.followers}</td>
                    <td className="py-3 md:py-4 px-2 md:px-4 text-[#F8F9FA]/80 text-sm md:text-base">{competitor.posts}</td>
                    <td className="py-3 md:py-4 px-2 md:px-4"><span className="text-[#42FFB6] text-sm md:text-base">{competitor.engagementRate}</span></td>
                    <td className="py-3 md:py-4 px-2 md:px-4">
                      <div className="flex items-center gap-2">
                        {competitor.trend === 'up' ? <TrendingUp className="w-3 h-3 md:w-4 md:h-4 text-[#42FFB6]" /> : <TrendingDown className="w-3 h-3 md:w-4 md:h-4 text-red-400" />}
                        <span className={`${competitor.trend === 'up' ? 'text-[#42FFB6]' : 'text-red-400'} text-sm md:text-base`}>{competitor.monthlyGrowth}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-4 md:gap-8">
          {loading ? <ChartSkeleton /> : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#1A1F25] rounded-xl p-4 md:p-8 border border-white/5">
              <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">{t.competitor.aiInsights}</h3>
              <div className="space-y-4">
                <div className="bg-[#0A2540] p-4 rounded-lg border border-white/5">
                  <h4 className="text-[#42FFB6] font-semibold mb-2 text-sm md:text-base">Strengths</h4>
                  <p className="text-xs md:text-sm text-white/70">Zain Sudan dominates video content engagement. Bank of Khartoum leads in customer service response time.</p>
                </div>
                <div className="bg-[#0A2540] p-4 rounded-lg border border-white/5">
                  <h4 className="text-yellow-400 font-semibold mb-2 text-sm md:text-base">Opportunities</h4>
                  <p className="text-xs md:text-sm text-white/70">Gap in educational content for financial services. High demand for TikTok content in the food sector.</p>
                </div>
              </div>
            </motion.div>
          )}
          {loading ? <ChartSkeleton /> : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-[#1A1F25] rounded-xl p-4 md:p-8 border border-white/5">
              <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-white">Market Share</h3>
              <div className="aspect-video bg-gradient-to-br from-[#42FFB6]/10 to-[#00D1FF]/10 rounded-lg flex items-center justify-center text-white/50">
                <BarChart2 className="w-12 h-12 md:w-16 md:h-16" />
                <p className="text-sm md:text-base ml-2">Interactive Chart Placeholder</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default CompetitorTracking;
