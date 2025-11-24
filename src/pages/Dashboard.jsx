
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, Target, TrendingUp, Brain, 
  Library, PieChart, BarChart2, Tag, Shield, Users, Search, 
  ArrowRight, Zap, Activity, Layers, Settings, FileText
} from 'lucide-react';
import KPICard from '@/components/Dashboard/KPICard';
import ProductCard from '@/components/Dashboard/ProductCard';
import { CardSkeleton } from '@/components/Skeletons';

const Dashboard = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      loadData();
    }, 800);
  }, [language]);

  const loadData = () => {
    const t = language === 'en' ? {
      brand: 'Brand Health',
      mkt: 'Market Activity',
      inf: 'Influencers Count',
      price: 'Price Updates',
      comp: 'Competitors',
      ads: 'Ads Collected',
      camp: 'Analyzed Campaigns',
      ai: 'AI Intelligence Points',
      sub: {
        score: 'Positive Sentiment',
        index: 'Vs Last Month',
        total: 'Active Profiles',
        changes: 'In Last 24h',
        track: 'Being Tracked',
        new: 'Added This Week',
        reports: 'Generated Reports',
        learning: 'Learning Score'
      }
    } : {
      brand: 'صحة العلامة',
      mkt: 'نشاط السوق',
      inf: 'عدد المؤثرين',
      price: 'تحديثات الأسعار',
      comp: 'المنافسين',
      ads: 'الإعلانات المجمعة',
      camp: 'الحملات المحللة',
      ai: 'نقاط الذكاء الاصطناعي',
      sub: {
        score: 'مشاعر إيجابية',
        index: 'مقارنة بالشهر الماضي',
        total: 'حسابات نشطة',
        changes: 'في آخر 24 ساعة',
        track: 'يتم تتبعهم',
        new: 'أضيفت هذا الأسبوع',
        reports: 'تقارير منشأة',
        learning: 'نقاط التعلم'
      }
    };

    setStats([
      { id: 1, label: t.brand, value: '94/100', icon: Shield, subtext: t.sub.score, change: '+2.4%', trend: 'up', color: 'from-green-500' },
      { id: 2, label: t.mkt, value: '8,430', icon: Activity, subtext: t.sub.index, change: '+12%', trend: 'up', color: 'from-blue-500' },
      { id: 3, label: t.inf, value: '1,245', icon: Users, subtext: t.sub.total, change: '+5', trend: 'up', color: 'from-purple-500' },
      { id: 4, label: t.price, value: '342', icon: Tag, subtext: t.sub.changes, change: '-8', trend: 'down', color: 'from-red-500' },
      { id: 5, label: t.comp, value: '12', icon: Target, subtext: t.sub.track, change: '0', trend: 'neutral', color: 'from-orange-500' },
      { id: 6, label: t.ads, value: '45.2K', icon: Library, subtext: t.sub.new, change: '+1.2K', trend: 'up', color: 'from-cyan-500' },
      { id: 7, label: t.camp, value: '86', icon: Search, subtext: t.sub.reports, change: '+4', trend: 'up', color: 'from-indigo-500' },
      { id: 8, label: t.ai, value: '3,500', icon: Brain, subtext: t.sub.learning, change: '+150', trend: 'up', color: 'from-emerald-500' },
    ]);

    setLoading(false);
  };

  // Updated to point to internal dashboard modules
  const productList = [
    { title: language === 'en' ? 'Ads Library' : 'مكتبة الإعلانات', desc: language === 'en' ? 'Browse local ads' : 'تصفح الإعلانات المحلية', icon: Library, link: '/dashboard/ads-library' },
    { title: language === 'en' ? 'Competitor Tracking' : 'تتبع المنافسين', desc: language === 'en' ? 'Monitor strategies' : 'راقب الاستراتيجيات', icon: Target, link: '/dashboard/competitor-tracking' },
    { title: language === 'en' ? 'Sector Intelligence' : 'ذكاء القطاعات', desc: language === 'en' ? 'Deep market insights' : 'رؤى السوق العميقة', icon: PieChart, link: '/dashboard/sector-intelligence' },
    { title: language === 'en' ? 'Content Intelligence' : 'ذكاء المحتوى', desc: language === 'en' ? 'Viral trends' : 'المحتوى الفيروسي', icon: BarChart2, link: '/dashboard/content-intelligence' },
    { title: language === 'en' ? 'Influencers' : 'المؤثرين', desc: language === 'en' ? 'Find creators' : 'اكتشف المبدعين', icon: Users, link: '/dashboard/influencers' },
    { title: language === 'en' ? 'Price Monitor' : 'مراقب الأسعار', desc: language === 'en' ? 'Track pricing' : 'تتبع الأسعار', icon: Tag, link: '/dashboard/price-monitor' },
    { title: language === 'en' ? 'Brand Health' : 'صحة العلامة', desc: language === 'en' ? 'Reputation' : 'السمعة', icon: Shield, link: '/dashboard/brand-health' },
    { title: language === 'en' ? 'Reports Center' : 'مركز التقارير', desc: language === 'en' ? 'Export data' : 'تصدير البيانات', icon: FileText, link: '/dashboard/reports-center' },
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Dashboard' : 'لوحة التحكم'} - Markeet Scope</title>
      </Helmet>

      <div className="dashboard-container space-y-8">
        {/* 1. Profile Header */}
        <section className="profile-header">
           <div className="relative rounded-2xl overflow-hidden bg-[#0F2439] border border-[#1E3A5F] p-8">
             <div className="absolute inset-0 bg-gradient-to-r from-[#071421] to-[#0F2439] z-0"></div>
             <div className="absolute right-0 top-0 w-1/3 h-full bg-[#16E0F6]/10 blur-3xl"></div>
             
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-6">
                 <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-[#16E0F6] to-blue-600">
                   <div className="w-full h-full rounded-full bg-[#0F2439] flex items-center justify-center text-2xl font-bold text-white">
                      {user?.avatar || 'MB'}
                   </div>
                 </div>
                 <div>
                   <h1 className="text-3xl font-bold text-white mb-1">Mohamed Babiller</h1>
                   <div className="flex flex-wrap gap-4 text-sm">
                     <span className="text-[#16E0F6] font-bold bg-[#16E0F6]/10 px-3 py-1 rounded-full">Business Plan</span>
                     <span className="text-gray-400 flex items-center gap-1"><Zap className="w-4 h-4 text-yellow-400" /> 3,500 AI Points</span>
                     <span className="text-gray-400 flex items-center gap-1"><Layers className="w-4 h-4" /> 8 Products</span>
                   </div>
                 </div>
               </div>
               
               <Link to="/profile">
                 <Button className="bg-[#1E3A5F] text-white hover:bg-[#2A4B74] border border-[#16E0F6]/30 gap-2 h-12 px-6 rounded-xl">
                   <Settings className="w-4 h-4" />
                   {language === 'en' ? 'Edit Account' : 'تعديل الحساب'}
                 </Button>
               </Link>
             </div>
           </div>
        </section>

        {/* 2. KPI Grid 4x2 */}
        <section className="kpi-grid">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
             <Activity className="w-5 h-5 text-[#16E0F6]" /> 
             {language === 'en' ? 'Performance Overview' : 'نظرة عامة على الأداء'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {loading 
              ? Array(8).fill(0).map((_, i) => <CardSkeleton key={i} />)
              : stats.map((stat, index) => (
                <KPICard key={stat.id} {...stat} delay={index * 0.05} />
              ))
            }
          </div>
        </section>

        {/* 3. Quick Access Modules */}
        <section className="products-section">
           <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                 <Layers className="w-5 h-5 text-[#16E0F6]" />
                 {language === 'en' ? 'Quick Access' : 'الوصول السريع'}
              </h2>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
             {productList.map((prod, i) => (
               <ProductCard key={i} {...prod} delay={0.2 + (i * 0.05)} />
             ))}
           </div>
        </section>

      </div>
    </>
  );
};

export default Dashboard;
