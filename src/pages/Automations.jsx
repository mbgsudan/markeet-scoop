
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Bot, Bell, FileText, Search, Clock, Settings, ArrowRight, CheckCircle } from 'lucide-react';

const Automations = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const [automations, setAutomations] = useState([
    { id: 1, title: language === 'en' ? 'Competitor Ad Alert' : 'تنبيه إعلانات المنافسين', desc: language === 'en' ? 'Instant notification when competitors launch new ads' : 'إشعار فوري عند إطلاق المنافسين لإعلانات جديدة', icon: Bell, active: true },
    { id: 2, title: language === 'en' ? 'Weekly AI Summary' : 'ملخص الذكاء الاصطناعي الأسبوعي', desc: language === 'en' ? 'Generate and email weekly performance reports' : 'إنشاء وإرسال تقارير الأداء الأسبوعية عبر البريد الإلكتروني', icon: FileText, active: true },
    { id: 3, title: language === 'en' ? 'Auto-Sector Analysis' : 'تحليل القطاع التلقائي', desc: language === 'en' ? 'Deep dive analysis of sector trends every month' : 'تحليل عميق لاتجاهات القطاع كل شهر', icon: Search, active: false },
    { id: 4, title: language === 'en' ? 'Daily Page Scan' : 'مسح الصفحة اليومي', desc: language === 'en' ? 'Scan competitor pages for changes daily' : 'مسح صفحات المنافسين بحثًا عن التغييرات يوميًا', icon: Clock, active: true },
    { id: 5, title: language === 'en' ? 'Content Quality Check' : 'فحص جودة المحتوى', desc: language === 'en' ? 'AI review of content before posting' : 'مراجعة الذكاء الاصطناعي للمحتوى قبل النشر', icon: Bot, active: false }
  ]);

  const toggleAutomation = (id) => {
    setAutomations(automations.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };

  return (
    <>
      <Helmet>
        <title>{t.automations.title} - Markeet Scope</title>
      </Helmet>

      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-white">{t.automations.title}</h1>
          <p className="text-xl text-[#F8F9FA]/70 max-w-3xl mx-auto">{t.automations.subtitle}</p>
        </motion.div>

        {/* Workflow Diagrams */}
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#1A1F25] p-6 rounded-xl border border-white/5"
            >
              <h3 className="font-bold text-white mb-4 text-center">Workflow {i}</h3>
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#0A2540] border border-white/10 flex items-center justify-center">
                  <Search className="w-5 h-5 text-[#42FFB6]" />
                </div>
                <ArrowRight className="w-5 h-5 text-white/20 rotate-90" />
                <div className="w-12 h-12 rounded-lg bg-[#0A2540] border border-white/10 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#0094FF]" />
                </div>
                <ArrowRight className="w-5 h-5 text-white/20 rotate-90" />
                <div className="w-12 h-12 rounded-lg bg-[#0A2540] border border-white/10 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#FF6B9D]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6">
          {automations.map((auto, index) => (
            <motion.div 
              key={auto.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-[#1A1F25] rounded-xl p-6 border transition-all ${auto.active ? 'border-[#42FFB6]/50 shadow-lg shadow-[#42FFB6]/5' : 'border-white/5'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${auto.active ? 'bg-[#42FFB6]/20 text-[#42FFB6]' : 'bg-white/5 text-white/40'}`}>
                    <auto.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{auto.title}</h3>
                    <p className="text-[#F8F9FA]/60">{auto.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-sm font-medium ${auto.active ? 'text-[#42FFB6]' : 'text-white/40'}`}>
                    {auto.active ? t.automations.active : t.automations.inactive}
                  </span>
                  <button 
                    onClick={() => toggleAutomation(auto.id)}
                    className={`w-14 h-8 rounded-full p-1 transition-colors ${auto.active ? 'bg-[#42FFB6]' : 'bg-white/10'}`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${auto.active ? 'translate-x-6 rtl:-translate-x-6' : ''}`}></div>
                  </button>
                  <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/10">
                    <Settings className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center pt-8">
          <Button className="bg-gradient-to-r from-[#0094FF] to-[#00D1FF] text-white font-bold text-lg px-12 py-6 hover:opacity-90">
            <CheckCircle className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
            {t.automations.enable}
          </Button>
        </div>
      </div>
    </>
  );
};

export default Automations;
