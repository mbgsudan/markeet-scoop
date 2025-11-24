
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Play, BarChart2, Brain, FileText, Target, 
  Layout, Users, ShoppingCart, Zap, Lightbulb, Star, Shield
} from 'lucide-react';

const Landing = () => {
  const { language } = useLanguage();
  const [activeAiStatus, setActiveAiStatus] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // AI Status messages for Hero
  const aiStatuses = language === 'en' ? [
    "Analyzing 120 ads in the last hour...",
    "Discovering 3 new content trends...",
    "Updating prices in 27 stores...",
    "Adding 12 new influencers to system..."
  ] : [
    "تحليل 120 إعلان خلال آخر ساعة...",
    "اكتشاف 3 اتجاهات محتوى جديدة...",
    "تحديث أسعار السوق في 27 متجر...",
    "إضافة 12 مؤثّر جديد للنظام..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAiStatus((prev) => (prev + 1) % aiStatuses.length);
    }, 3000);
    
    // Show insight bubble after 2 seconds
    setTimeout(() => setShowBubble(true), 2000);

    return () => clearInterval(interval);
  }, [aiStatuses.length]);

  const t = language === 'en' ? {
    hero: {
      title: "Sudanese Market Intelligence in One Page — Faster Decisions",
      desc: "The first integrated platform providing real-time AI analysis for ads, competitors, influencers, and market behavior in Sudan.",
      ctaPrimary: "Start Free Trial",
      ctaSecondary: "Watch Demo",
      trust: {
        ads: "45k+ Ads Analyzed",
        inf: "1,200+ Influencers",
        sectors: "8+ Sectors",
        ai: "3,500 AI Points"
      }
    },
    why: {
      title: "Why This Page Matters",
      items: [
        { title: "Market Analysis in Seconds", desc: "Instant access to comprehensive data.", icon: Zap },
        { title: "Real-time AI Insights", desc: "Smart algorithms detecting trends as they happen.", icon: Brain },
        { title: "Automatic PDF Reports", desc: "Generate professional reports with one click.", icon: FileText },
        { title: "Direct Competitor Comparison", desc: "Benchmark your brand against market leaders.", icon: Target }
      ]
    },
    products: {
      title: "Integrated Solutions",
      explore: "Explore Now",
      items: [
        { title: "Ads Library", icon: Layout, img: "ads" },
        { title: "Competitor Tracking", icon: Target, img: "competitors" },
        { title: "Sector Intelligence", icon: BarChart2, img: "sector" },
        { title: "Content Intelligence", icon: FileText, img: "content" },
        { title: "Influencers", icon: Users, img: "influencers" },
        { title: "Price Monitor", icon: ShoppingCart, img: "price" }
      ]
    },
    steps: {
      title: "How It Works",
      items: [
        "Register Account",
        "Choose Right Product",
        "View Data & Analytics",
        "Make Confident Decisions"
      ]
    },
    finalCta: {
      title: "Start Your Free Trial Today — One Decision Could Change Your Brand",
      register: "Register Now",
      contact: "Contact Sales"
    }
  } : {
    hero: {
      title: "ذكاء السوق السوداني في صفحة واحدة — قرارات أسرع",
      desc: "المنصة المتكاملة الأولى التي توفر تحليلات ذكاء اصطناعي لحظية للإعلانات، المنافسين، المؤثرين، وسلوك السوق في السودان.",
      ctaPrimary: "ابدأ تجربتك المجانية",
      ctaSecondary: "شاهد المنصة الآن",
      trust: {
        ads: "45,000+ إعلان محلل",
        inf: "1,200+ مؤثر",
        sectors: "8+ قطاعات",
        ai: "3,500 نقطة ذكاء"
      }
    },
    why: {
      title: "لماذا هذه الصفحة مهمة؟",
      items: [
        { title: "تحليل السوق في ثوانٍ", desc: "وصول فوري لبيانات شاملة ودقيقة.", icon: Zap },
        { title: "رؤى ذكاء اصطناعي لحظية", desc: "خوارزميات ذكية تكتشف الاتجاهات فور حدوثها.", icon: Brain },
        { title: "تقارير PDF تلقائية", desc: "أنشئ تقارير احترافية بضغطة زر واحدة.", icon: FileText },
        { title: "مقارنة مباشرة مع المنافسين", desc: "قياس أداء علامتك مقابل قادة السوق.", icon: Target }
      ]
    },
    products: {
      title: "حلول متكاملة لنمو أعمالك",
      explore: "استكشف الآن",
      items: [
        { title: "مكتبة الإعلانات", icon: Layout, img: "ads" },
        { title: "تتبع المنافسين", icon: Target, img: "competitors" },
        { title: "ذكاء القطاعات", icon: BarChart2, img: "sector" },
        { title: "ذكاء المحتوى", icon: FileText, img: "content" },
        { title: "المؤثرين", icon: Users, img: "influencers" },
        { title: "مراقب الأسعار", icon: ShoppingCart, img: "price" }
      ]
    },
    steps: {
      title: "كيف تعمل المنصة",
      items: [
        "أنشئ حسابك",
        "اختر المنتج المناسب",
        "شاهد البيانات والرسوم",
        "اتخذ قرارات دقيقة"
      ]
    },
    finalCta: {
      title: "ابدأ تجربتك المجانية اليوم — قرار واحد قد يغيّر أداء علامتك",
      register: "سجل الآن",
      contact: "فريق المبيعات"
    }
  };

  return (
    <div className="min-h-screen bg-[#071421] text-white font-arabic overflow-x-hidden">
      <Helmet>
        <title>{language === 'en' ? 'MarketScope - Landing Page' : 'ماركيت سكوب - صفحة الهبوط'}</title>
      </Helmet>

      {/* Smart Insight Bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 right-8 z-50 bg-[#0F2439]/90 backdrop-blur-md border border-[#3EC7E0]/30 p-4 rounded-2xl shadow-2xl shadow-[#3EC7E0]/10 max-w-xs hidden lg:block"
          >
            <div className="flex items-start gap-3">
              <div className="bg-[#3EC7E0]/20 p-2 rounded-full flex-shrink-0">
                <Lightbulb className="w-5 h-5 text-[#3EC7E0]" />
              </div>
              <div>
                <h4 className="text-[#3EC7E0] font-bold text-sm mb-1">{language === 'en' ? 'Did you know?' : 'هل تعلم؟'}</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {language === 'en' ? 'Most active ads right now: Telecom Sector.' : 'أكثر الإعلانات نشاطاً الآن: قطاع الاتصالات.'}
                </p>
              </div>
              <button onClick={() => setShowBubble(false)} className="text-gray-500 hover:text-white ml-auto self-start">×</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-[#071421]"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3EC7E0]/5 blur-[150px] rounded-full -z-0"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#2EA3F2]/5 blur-[100px] rounded-full -z-0"></div>

        <div className="container-width relative z-10">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight"
            >
              {t.hero.title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              {t.hero.desc}
            </motion.p>

            {/* AI Status Bar */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="inline-flex items-center gap-3 bg-[#0F2439] border border-[#3EC7E0]/30 rounded-full px-5 py-2 mb-12 shadow-lg shadow-[#3EC7E0]/5"
            >
              <div className="w-2 h-2 rounded-full bg-[#3EC7E0] animate-pulse"></div>
              <span className="text-sm text-[#3EC7E0] font-mono tracking-wide">
                {aiStatuses[activeAiStatus]}
              </span>
            </motion.div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Link to="/signup">
                <button className="btn-primary w-full sm:w-auto">
                  {t.hero.ctaPrimary}
                </button>
              </Link>
              <Link to="/demo">
                <button className="btn-outline w-full sm:w-auto gap-2">
                  <Play className="w-5 h-5" /> {t.hero.ctaSecondary}
                </button>
              </Link>
            </div>

            {/* Trust Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-[#1E3A5F]/50">
              {Object.values(t.hero.trust).map((metric, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-white font-bold text-xl md:text-2xl mb-1">{metric.split(' ')[0]}</p>
                  <p className="text-gray-500 text-sm">{metric.split(' ').slice(1).join(' ')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why This Page Matters */}
      <section className="section-padding bg-[#0F2439]">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">{t.why.title}</h2>
            <div className="w-24 h-1 bg-[#3EC7E0] mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.why.items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-[#071421] p-8 rounded-2xl border border-[#1E3A5F] hover:border-[#3EC7E0] transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0F2439] border border-[#1E3A5F] flex items-center justify-center mb-6 text-[#3EC7E0] group-hover:bg-[#3EC7E0] group-hover:text-[#071421] transition-all">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product Cards */}
      <section className="section-padding bg-[#071421]">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">{t.products.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.products.items.map((prod, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group overflow-hidden rounded-2xl bg-[#0F2439] border border-[#1E3A5F] hover:border-[#3EC7E0] transition-all duration-500 h-full flex flex-col"
              >
                <div className="p-8 flex flex-col h-full relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#3EC7E0]/10 flex items-center justify-center text-[#3EC7E0]">
                      <prod.icon className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-white">{prod.title}</h3>
                  
                  <div className="mt-auto pt-6">
                    <button className="text-[#3EC7E0] font-bold text-sm flex items-center gap-2 group/btn">
                      {t.products.explore} 
                      <ArrowRight className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${language === 'ar' ? 'rotate-180 group-hover/btn:-translate-x-1' : ''}`} />
                    </button>
                  </div>
                </div>
                
                {/* Background Image Fade */}
                <div className="absolute bottom-0 right-0 w-2/3 h-2/3 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                   <img 
                     src={`https://source.unsplash.com/featured/?${prod.img},technology`} 
                     alt="" 
                     className="w-full h-full object-cover mask-image-gradient" 
                     style={{ maskImage: 'linear-gradient(to top left, black, transparent)' }}
                   />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="section-padding bg-[#0F2439] relative overflow-hidden">
        <div className="container-width relative z-10">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-20 text-white">{t.steps.title}</h2>
          <div className="grid md:grid-cols-4 gap-8 relative">
             {/* Connecting Line */}
             <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-[#1E3A5F] -z-10"></div>
             
             {t.steps.items.map((step, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.2 }}
                 className="text-center group"
               >
                 <div className="w-20 h-20 mx-auto bg-[#071421] border-2 border-[#1E3A5F] group-hover:border-[#3EC7E0] rounded-full flex items-center justify-center text-2xl font-bold text-[#3EC7E0] mb-6 shadow-xl transition-colors relative z-10">
                   {i + 1}
                 </div>
                 <h3 className="text-lg font-bold text-white max-w-[200px] mx-auto">{step}</h3>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="section-padding relative overflow-hidden bg-[#071421]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2439] to-[#071421]"></div>
        <div className="container-width text-center relative z-10">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-8 max-w-4xl mx-auto leading-tight">
            {t.finalCta.title}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/signup">
              <button className="btn-primary w-full sm:w-auto">
                {t.finalCta.register}
              </button>
            </Link>
            <Link to="/contact">
              <button className="btn-outline w-full sm:w-auto bg-[#071421]">
                {t.finalCta.contact}
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
