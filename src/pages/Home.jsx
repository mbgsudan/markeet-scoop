
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BarChart2, Target, Shield, ArrowRight, CheckCircle2, TrendingUp, Zap, Users, Layout, Play, Search, Tag, X
} from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';

const Home = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [showVideoOverlay, setShowVideoOverlay] = useState(true);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = async () => {
    if (!email) {
      toast({ title: language === 'en' ? 'Error' : 'خطأ', description: language === 'en' ? 'Please enter your email.' : 'الرجاء إدخال البريد الإلكتروني.', variant: 'destructive' });
      return;
    }
    try {
      const { error } = await supabase.from('subscriptions').insert([{ email, created_at: new Date().toISOString() }]);
      if (error) throw error;
      toast({ title: language === 'en' ? 'Subscribed!' : 'تم الاشتراك!', description: language === 'en' ? 'You will receive daily updates.' : 'ستتلقى تحديثات يومية.' });
      setEmail('');
    } catch (error) {
      console.error(error);
      toast({ title: language === 'en' ? 'Error' : 'خطأ', description: language === 'en' ? 'Failed to subscribe. Please try again.' : 'فشل الاشتراك. يرجى المحاولة مرة أخرى.', variant: 'destructive' });
    }
  };

  const t = language === 'ar' ? {
    hero: {
      title: "ذكاء تسويقي للسوق السوداني – كله في مكان واحد",
      subtitle: "حلول تعتمد على البيانات السودانية: الإعلانات – المنافسين – القطاعات – المؤثرين – الأسعار",
      cta1: "ابدأ الآن",
      cta2: "اطلب عرض للشركات",
      bubble1: "+45K إعلانات",
      bubble2: "+1.2K مؤثرين",
      bubble3: "+342 تحديث أسعار"
    },
    products: "منتجاتنا المميزة",
    video: {
      title: "شاهد المنصة في العمل",
      desc: "جولة سريعة داخل أدوات تحليل السوق والمنافسين"
    },
    pricing: {
      title: "خطط تناسب الجميع",
      subtitle: "اختر الخطة المناسبة لنمو أعمالك",
      plans: {
        basic: "الأساسية",
        pro: "المحترفة",
        business: "الأعمال"
      }
    },
    daily: "الموجز اليومي عبر واتساب",
    explore: "اكتشف الآن"
  } : {
    hero: {
      title: "Sudan Market Intelligence – All in One Place",
      subtitle: "Data-driven solutions: Ads – Competitors – Sectors – Influencers – Prices",
      cta1: "Start Now",
      cta2: "Request Enterprise Demo",
      bubble1: "+45K Ads",
      bubble2: "+1.2K Influencers",
      bubble3: "+342 Price Updates"
    },
    products: "Featured Products",
    video: {
      title: "Platform In Action",
      desc: "A quick tour inside our market and competitor analysis tools"
    },
    pricing: {
      title: "Plans for Everyone",
      subtitle: "Choose the right plan for your business growth",
      plans: {
        basic: "Basic",
        pro: "Pro",
        business: "Business"
      }
    },
    daily: "Daily WhatsApp Briefing",
    explore: "Explore Now"
  };

  const featuredProducts = [
    { title: language === 'en' ? "Ads Library" : "مكتبة الإعلانات", desc: language === 'en' ? "Access thousands of local ads" : "الوصول إلى آلاف الإعلانات المحلية", icon: Layout, link: "/products/ads-library" },
    { title: language === 'en' ? "Competitor Tracking" : "تتبع المنافسين", desc: language === 'en' ? "Monitor rival strategies" : "راقب استراتيجيات المنافسين", icon: Target, link: "/products/competitor-tracking" },
    { title: language === 'en' ? "Sector Intelligence" : "ذكاء القطاعات", desc: language === 'en' ? "Deep market insights" : "رؤى عميقة للسوق", icon: BarChart2, link: "/products/sector-intelligence" },
    { title: language === 'en' ? "Influencers" : "المؤثرين", desc: language === 'en' ? "Find top creators" : "اعثر على أفضل المبدعين", icon: Users, link: "/products/influencers" },
    { title: language === 'en' ? "Price Monitor" : "مراقب الأسعار", desc: language === 'en' ? "Track market prices" : "تتبع أسعار السوق", icon: Tag, link: "/products/price-monitor" },
    { title: language === 'en' ? "Content Hub" : "مركز المحتوى", desc: language === 'en' ? "Viral trends analysis" : "تحليل الترندات الفيروسية", icon: Zap, link: "/products/content-intelligence" },
  ];

  return (
    <>
      <Helmet>
        <title>{t.hero.title} - MarketScope</title>
      </Helmet>

      {/* Hero Section */}
      <section className="min-h-[90vh] pt-32 pb-20 bg-background relative overflow-hidden flex items-center">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 mix-blend-overlay pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 blur-[100px] rounded-full -z-10"></div>

        <div className="container-width relative z-10">
          <div className="text-center max-w-5xl mx-auto relative">

            {/* Animated Bubbles */}
            <div className="hidden lg:block">
              <motion.div
                className="absolute -left-20 top-10 bg-card/80 backdrop-blur-md border border-primary/30 rounded-full px-6 py-3 text-primary font-bold shadow-lg animate-float-slow"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                {t.hero.bubble1}
              </motion.div>
              <motion.div
                className="absolute -right-10 bottom-20 bg-card/80 backdrop-blur-md border border-accent/30 rounded-full px-6 py-3 text-accent font-bold shadow-lg animate-float-medium"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                {t.hero.bubble2}
              </motion.div>
              <motion.div
                className="absolute right-20 -top-10 bg-card/80 backdrop-blur-md border border-purple-500/30 rounded-full px-6 py-3 text-purple-400 font-bold shadow-lg animate-float-slow"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                {t.hero.bubble3}
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-7xl font-extrabold text-foreground mb-8 leading-tight tracking-tight"
            >
              {t.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-light"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link to="/signup">
                <button className="btn-primary w-full sm:w-auto group">
                  {t.hero.cta1}
                  <ArrowRight className={`w-5 h-5 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'} group-hover:translate-x-1 transition-transform`} />
                </button>
              </Link>
              <Link to="/demo">
                <button className="btn-outline w-full sm:w-auto">
                  {t.hero.cta2}
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-20 relative mx-auto max-w-5xl"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-card aspect-video relative group">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40 z-10 pointer-events-none"></div>
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
                  alt="MarketScope Dashboard"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                />
                {/* Floating UI Elements on Image */}
                <div className="absolute top-4 left-4 right-4 flex justify-between z-20">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-card relative">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">{t.products}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((prod, i) => (
              <Link key={i} to={prod.link} className="h-full">
                <motion.div
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="bg-background p-8 rounded-2xl border border-border hover:border-primary transition-all duration-300 h-full flex flex-col group shadow-lg hover:shadow-primary/10 relative overflow-hidden"
                >
                  {/* Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 relative z-10">
                    <prod.icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors relative z-10">{prod.title}</h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed flex-grow relative z-10">{prod.desc}</p>

                  <div className="mt-auto relative z-10">
                    <span className="text-sm font-bold text-primary flex items-center gap-2 group/btn">
                      {t.explore}
                      <ArrowRight className={`w-4 h-4 transition-transform group-hover/btn:translate-x-1 ${language === 'ar' ? 'rotate-180 group-hover/btn:-translate-x-1' : ''}`} />
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Platform in Action */}
      <section className="section-padding bg-background relative">
        <div className="container-width">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-wider text-sm mb-3 block">{language === 'en' ? 'Live Demo' : 'عرض حي'}</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">{t.video.title}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t.video.desc}</p>
          </div>

          <div className="max-w-5xl mx-auto relative">
            <div
              className="aspect-video bg-card rounded-[2rem] overflow-hidden shadow-2xl border border-border group relative cursor-pointer"
              onClick={() => setIsVideoOpen(true)}
            >
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
                alt="Platform Video Preview"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/40"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(62,199,224,0.4)]">
                  <Play className="w-8 h-8 text-primary-foreground fill-current ml-1" />
                </div>
              </div>
            </div>

            {/* Decorative elements around video */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="section-padding bg-card">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">{t.pricing.title}</h2>
            <p className="text-muted-foreground text-lg">{t.pricing.subtitle}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-background rounded-3xl p-8 border border-border hover:border-primary/50 transition-all duration-300 flex flex-col">
              <h3 className="text-xl font-bold mb-2 text-foreground">{t.pricing.plans.basic}</h3>
              <div className="text-4xl font-bold text-foreground mb-6">$49<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <p className="text-muted-foreground text-sm mb-8 h-10">Perfect for individuals just starting out.</p>
              <ul className="space-y-4 mb-8 text-muted-foreground flex-grow">
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Ads Library Access</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Content Hub Ideas</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> 1 Competitor Tracking</li>
              </ul>
              <Link to="/signup" className="mt-auto">
                <button className="btn-secondary w-full bg-card text-foreground border-border hover:bg-primary hover:text-primary-foreground text-base">
                  {language === 'en' ? 'Get Basic' : 'احصل على الأساسية'}
                </button>
              </Link>
            </div>

            {/* Pro Plan (Highlighted) */}
            <div className="bg-card rounded-3xl p-8 border-2 border-primary shadow-2xl shadow-primary/10 relative transform lg:-translate-y-4 flex flex-col z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-1 rounded-full text-sm font-bold shadow-lg">
                {language === 'en' ? 'Most Popular' : 'الأكثر طلباً'}
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">{t.pricing.plans.pro}</h3>
              <div className="text-4xl font-bold text-primary mb-6">$149<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <p className="text-muted-foreground text-sm mb-8 h-10">For growing brands needing deeper insights.</p>
              <ul className="space-y-4 mb-8 text-muted-foreground flex-grow">
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Everything in Basic</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> 5 Competitors Tracking</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Price Monitor</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Standard PDF Reports</li>
              </ul>
              <Link to="/signup" className="mt-auto">
                <button className="btn-primary w-full">
                  {language === 'en' ? 'Get Pro' : 'احصل على المحترفة'}
                </button>
              </Link>
            </div>

            {/* Business Plan */}
            <div className="bg-background rounded-3xl p-8 border border-border hover:border-primary/50 transition-all duration-300 flex flex-col">
              <h3 className="text-xl font-bold mb-2 text-foreground">{t.pricing.plans.business}</h3>
              <div className="text-4xl font-bold text-foreground mb-6">$299<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <p className="text-muted-foreground text-sm mb-8 h-10">For agencies managing multiple clients.</p>
              <ul className="space-y-4 mb-8 text-muted-foreground flex-grow">
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> White Label Reports</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> API Access</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Brand Health Analysis</li>
                <li className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> Unlimited Influencers</li>
              </ul>
              <Link to="/signup" className="mt-auto">
                <button className="btn-secondary w-full bg-card text-foreground border-border hover:bg-primary hover:text-primary-foreground text-base">
                  {language === 'en' ? 'Get Business' : 'احصل على الأعمال'}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Briefing */}
      <section className="section-padding bg-background border-t border-border">
        <div className="container-width text-center">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-card to-background border border-border rounded-[2rem] p-8 lg:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="relative z-10">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary border border-primary/20">
                <Zap className="w-8 h-8" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">{t.daily}</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto">
                {language === 'en'
                  ? "Get a summary of the most important market moves in Sudan directly to your WhatsApp every morning."
                  : "احصل على ملخص لأهم تحركات السوق في السودان مباشرة عبر الواتساب كل صباح."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={language === 'en' ? "Enter your email" : "أدخل بريدك الإلكتروني"}
                  className="h-14 px-6 rounded-xl bg-background border border-border focus:border-primary outline-none text-foreground w-full placeholder:text-muted-foreground"
                />
                <button onClick={handleSubscribe} className="btn-primary w-full sm:w-auto whitespace-nowrap">
                  {language === 'en' ? 'Subscribe Free' : 'اشترك مجاناً'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={() => setIsVideoOpen(false)}
          >
            <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-border" onClick={e => e.stopPropagation()}>
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Platform Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;
