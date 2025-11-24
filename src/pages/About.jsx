
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Target, Eye, CheckCircle2, Shield, Zap, BarChart2 } from 'lucide-react';

const About = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "About Us",
    description: "A specialized platform for the Sudanese market, empowering businesses with data-driven insights.",
    solutions: [
      "Ads Library", "Competitor Tracking", "Price Monitor", 
      "Campaign Analysis", "Influencers Database", "Sector Intelligence", 
      "Ready Reports", "AI Tools"
    ],
    vision: { title: "Our Vision", text: "To be the #1 source for marketing data in Sudan." },
    mission: { title: "Our Mission", text: "Empowering businesses and entrepreneurs to compete professionally through advanced, easy-to-use intelligence tools." },
    values: { title: "Our Values", items: ["Transparency", "Accuracy", "Innovation", "Continuous Development"] }
  } : {
    title: "من نحن؟",
    description: "منصة متخصصة للسوق السوداني، تمكّن الشركات برؤى مبنية على البيانات.",
    solutions: [
      "مكتبة الإعلانات", "تتبع المنافسين", "مراقب الأسعار", 
      "تحليل الحملات", "قاعدة بيانات المؤثرين", "ذكاء القطاعات", 
      "تقارير جاهزة", "أدوات الذكاء الاصطناعي"
    ],
    vision: { title: "رؤيتنا", text: "أن نكون المصدر الأول للبيانات التسويقية في السودان." },
    mission: { title: "مهمتنا", text: "تمكين الشركات وروّاد الأعمال من المنافسة باحترافية عبر أدوات ذكاء متقدمة وسهلة الاستخدام." },
    values: { title: "قيمنا", items: ["الشفافية", "الدقة", "الابتكار", "التطوير المستمر"] }
  };

  return (
    <>
      <Helmet>
        <title>{content.title} - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen bg-[#071421] py-20 font-arabic text-white">
        <div className="container mx-auto px-4 lg:px-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h1 className="text-4xl font-bold text-white mb-6">{content.title}</h1>
            <p className="text-xl text-gray-400 leading-relaxed">{content.description}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0F2439] p-8 rounded-2xl border border-[#1E3A5F] hover:border-[#16E0F6]/50 transition-all"
            >
              <div className="w-14 h-14 bg-[#16E0F6]/10 rounded-xl flex items-center justify-center mb-6 text-[#16E0F6]">
                <Eye className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">{content.vision.title}</h2>
              <p className="text-gray-400 text-lg leading-relaxed">{content.vision.text}</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#0F2439] p-8 rounded-2xl border border-[#1E3A5F] hover:border-[#16E0F6]/50 transition-all"
            >
              <div className="w-14 h-14 bg-[#16E0F6]/10 rounded-xl flex items-center justify-center mb-6 text-[#16E0F6]">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">{content.mission.title}</h2>
              <p className="text-gray-400 text-lg leading-relaxed">{content.mission.text}</p>
            </motion.div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-10">{content.values.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {content.values.items.map((value, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#0F2439]/50 border border-[#1E3A5F] p-6 rounded-xl text-center hover:bg-[#16E0F6]/10 transition-colors"
                >
                  <Shield className="w-8 h-8 text-[#16E0F6] mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white">{value}</h3>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-[#0F2439] to-[#0A1A2F] rounded-3xl p-8 lg:p-12 border border-[#1E3A5F]"
          >
            <h2 className="text-2xl font-bold mb-10 text-center text-white">{language === 'en' ? 'Solutions We Offer' : 'الحلول التي نقدمها'}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.solutions.map((sol, i) => (
                <div key={i} className="flex items-center gap-3 bg-[#071421]/50 p-4 rounded-xl border border-[#1E3A5F]">
                  <CheckCircle2 className="w-5 h-5 text-[#16E0F6]" />
                  <span className="text-[#F8F9FA] font-medium">{sol}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </>
  );
};

export default About;
