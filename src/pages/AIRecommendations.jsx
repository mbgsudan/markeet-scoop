
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Brain, Zap, Target, TrendingUp, ArrowRight, CheckCircle2, AlertTriangle, BarChart, Search } from 'lucide-react';

const AIRecommendations = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const steps = [
    { icon: Search, title: language === 'en' ? 'Data Collection' : 'جمع البيانات', desc: language === 'en' ? 'Aggregating data from all social platforms' : 'تجميع البيانات من جميع المنصات الاجتماعية' },
    { icon: Brain, title: language === 'en' ? 'Analysis' : 'التحليل', desc: language === 'en' ? 'Deep learning analysis of content & performance' : 'تحليل التعلم العميق للمحتوى والأداء' },
    { icon: Target, title: language === 'en' ? 'Prediction' : 'التنبؤ', desc: language === 'en' ? 'Forecasting trends and engagement' : 'التنبؤ بالاتجاهات والتفاعل' },
    { icon: Zap, title: language === 'en' ? 'Recommendation' : 'التوصية', desc: language === 'en' ? 'Generating actionable strategic insights' : 'توليد رؤى استراتيجية قابلة للتنفيذ' }
  ];

  const types = [
    { title: language === 'en' ? 'Improve Posting Schedule' : 'تحسين جدول النشر', icon: BarChart },
    { title: language === 'en' ? 'Increase Video Content' : 'زيادة محتوى الفيديو', icon: TrendingUp },
    { title: language === 'en' ? 'Boost IG Reels' : 'تعزيز ريلز انستغرام', icon: Zap },
    { title: language === 'en' ? 'Enhance Brand Identity' : 'تعزيز هوية العلامة التجارية', icon: Target },
    { title: language === 'en' ? 'Explore New Locations' : 'استكشاف مواقع جديدة', icon: Search },
    { title: language === 'en' ? 'Fix Engagement Drop' : 'إصلاح انخفاض التفاعل', icon: AlertTriangle },
  ];

  const recommendations = [
    { platform: 'Instagram', issue: language === 'en' ? 'Low engagement on static posts' : 'تفاعل منخفض على المنشورات الثابتة', action: language === 'en' ? 'Switch to Reels format' : 'التحول إلى تنسيق Reels', impact: '+45%' },
    { platform: 'Facebook', issue: language === 'en' ? 'Posting time suboptimal' : 'وقت النشر غير مثالي', action: language === 'en' ? 'Post between 6 PM - 9 PM' : 'النشر بين 6 مساءً - 9 مساءً', impact: '+22%' },
    { platform: 'TikTok', issue: language === 'en' ? 'Missing trending audio' : 'فقدان الصوت الرائج', action: language === 'en' ? 'Use top 10 Sudan sounds' : 'استخدم أفضل 10 أصوات في السودان', impact: '+60%' }
  ];

  return (
    <>
      <Helmet>
        <title>{t.aiPage.title} - Markeet Scope</title>
      </Helmet>

      <div className="space-y-8 md:space-y-12 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-[#42FFB6]/10 rounded-full mb-4 md:mb-6">
            <Brain className="w-6 h-6 md:w-8 md:h-8 text-[#42FFB6]" />
          </div>
          <h1 className="text-2xl md:text-4xl font-bold mb-4 text-white">{t.aiPage.title}</h1>
          <p className="text-base md:text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto px-4">{t.aiPage.subtitle}</p>
        </motion.div>

        {/* How it Works Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1A1F25] p-5 md:p-6 rounded-xl border border-white/5 text-center relative z-10"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 mx-auto bg-gradient-to-br from-[#0094FF] to-[#00D1FF] rounded-full flex items-center justify-center mb-4">
                <step.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h3 className="font-bold text-white mb-2 text-base md:text-lg">{step.title}</h3>
              <p className="text-xs md:text-sm text-[#F8F9FA]/60">{step.desc}</p>
              {index < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-0 rtl:right-auto rtl:-left-4 rtl:rotate-180">
                  <ArrowRight className="w-6 h-6 text-[#42FFB6]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Recommendation Types */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6">{t.aiPage.types}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {types.map((type, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                className="bg-[#1A1F25] p-3 md:p-4 rounded-xl border border-white/5 hover:border-[#42FFB6] transition-colors text-center group flex flex-col items-center justify-center h-full"
              >
                <type.icon className="w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-3 text-[#F8F9FA]/50 group-hover:text-[#42FFB6] transition-colors" />
                <p className="text-xs md:text-sm font-medium text-white">{type.title}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Personalized Recommendations Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#1A1F25] rounded-xl border border-white/5 overflow-hidden"
        >
          <div className="p-4 md:p-6 border-b border-white/5">
            <h2 className="text-xl md:text-2xl font-bold text-white">{t.aiPage.personalized}</h2>
          </div>
          
          {/* Mobile Cards View */}
          <div className="md:hidden p-4 space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="bg-[#0A2540] rounded-lg p-4 border border-white/5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white">{rec.platform}</span>
                  <span className="text-[#0094FF] font-bold">{rec.impact}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-[#F8F9FA]/80">
                  <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                  <span>{rec.issue}</span>
                </div>
                <div className="text-sm text-[#42FFB6]">
                  <span className="text-white/60 mr-1">Action:</span>
                  {rec.action}
                </div>
                <Button size="sm" variant="outline" className="w-full border-[#42FFB6] text-[#42FFB6] hover:bg-[#42FFB6] hover:text-[#0A2540] h-10">
                  Apply
                </Button>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#0A2540]">
                <tr>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-semibold text-[#F8F9FA]/70">Platform</th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-semibold text-[#F8F9FA]/70">Issue Detected</th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-semibold text-[#F8F9FA]/70">Suggested Action</th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-semibold text-[#F8F9FA]/70">Expected Impact</th>
                  <th className="px-6 py-4 text-left rtl:text-right text-sm font-semibold text-[#F8F9FA]/70">Action</th>
                </tr>
              </thead>
              <tbody>
                {recommendations.map((rec, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium text-white">{rec.platform}</td>
                    <td className="px-6 py-4 text-[#F8F9FA]/80 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      {rec.issue}
                    </td>
                    <td className="px-6 py-4 text-[#42FFB6]">{rec.action}</td>
                    <td className="px-6 py-4 font-bold text-[#0094FF]">{rec.impact}</td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="outline" className="border-[#42FFB6] text-[#42FFB6] hover:bg-[#42FFB6] hover:text-[#0A2540]">
                        Apply
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="text-center pt-4 md:pt-8">
          <Button className="bg-gradient-to-r from-[#42FFB6] to-[#00D1FF] text-[#0A2540] font-bold text-lg px-8 md:px-12 py-4 md:py-6 hover:opacity-90 shadow-lg shadow-[#42FFB6]/20 w-full md:w-auto h-14 md:h-16">
            <Zap className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
            {t.aiPage.activate}
          </Button>
        </div>
      </div>
    </>
  );
};

export default AIRecommendations;
