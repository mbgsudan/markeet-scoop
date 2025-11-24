
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Clock, TrendingDown, Target, BarChart3, Brain, Building2, RefreshCw
} from 'lucide-react';

const WhySubscribe = () => {
  const { language } = useLanguage();

  const points = language === 'en' ? [
    { title: "Save Time", desc: "Data ready with one click.", icon: Clock },
    { title: "Reduce Costs", desc: "One platform covers everything.", icon: TrendingDown },
    { title: "Accurate Real Data", desc: "Based on real Sudanese market data.", icon: Target },
    { title: "Comprehensive Competitor View", desc: "Posts, growth, ads, content.", icon: BarChart3 },
    { title: "AI Assistance", desc: "Analysis + Recommendations for Sudan.", icon: Brain },
    { title: "Enterprise Ready", desc: "API, White Label, Custom Reports.", icon: Building2 },
    { title: "Continuous Updates", desc: "Always up to date with market changes.", icon: RefreshCw },
  ] : [
    { title: "توفير الوقت", desc: "البيانات جاهزة بضغطة زر.", icon: Clock },
    { title: "تقليل التكاليف", desc: "منصة واحدة تغطي كل شيء.", icon: TrendingDown },
    { title: "بيانات حقيقية دقيقة", desc: "مبنية على بيانات واقعية من السوق السوداني.", icon: Target },
    { title: "رؤية شاملة للمنافسة", desc: "منشورات، نمو، إعلانات، محتوى.", icon: BarChart3 },
    { title: "ذكاء اصطناعي يساعدك", desc: "نصوص + تحليل + توصيات للسوق السوداني.", icon: Brain },
    { title: "مخصصة للشركات", desc: "API، واجهة مخصصة (White Label)، تقارير خاصة.", icon: Building2 },
    { title: "تحديث مستمر", desc: "دائماً مواكبين لتغيرات السوق.", icon: RefreshCw },
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Why Subscribe?' : 'لماذا تشترك في منصتنا؟'} - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen bg-[#071421] py-20 font-arabic text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-20">
            <h1 className="text-4xl font-bold text-white mb-6">{language === 'en' ? 'Why Subscribe?' : 'لماذا تشترك في منصتنا؟'}</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">{language === 'en' ? 'Unlock the full potential of market intelligence.' : 'أطلق العنان للإمكانات الكاملة لذكاء السوق واتخذ قراراتك بثقة.'}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
            {points.map((point, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0F2439] p-8 rounded-2xl border border-[#1E3A5F] hover:border-[#16E0F6] transition-all hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 bg-[#16E0F6]/10 rounded-xl flex items-center justify-center mb-6 text-[#16E0F6] group-hover:bg-[#16E0F6] group-hover:text-[#071421] transition-colors">
                  <point.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{point.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{point.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center bg-gradient-to-r from-[#0F2439] to-[#0A1A2F] p-12 rounded-3xl border border-[#1E3A5F]">
            <h2 className="text-2xl font-bold text-white mb-8">{language === 'en' ? 'Ready to start?' : 'جاهز للبدء؟'}</h2>
            <Link to="/signup">
              <Button className="bg-[#16E0F6] text-[#071421] hover:bg-[#16E0F6]/90 font-bold text-lg h-14 px-10 rounded-xl shadow-lg shadow-[#16E0F6]/20">
                {language === 'en' ? 'Get Started Now' : 'ابدأ الآن'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhySubscribe;
