
import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { 
  Library, Target, PieChart, BarChart2, Users, Tag, Shield, FileText
} from 'lucide-react';

const ProductsOverview = () => {
  const { language } = useLanguage();

  const products = language === 'en' ? [
    { title: "Ads Library", desc: "Explore thousands of ads from top Sudanese brands.", icon: Library, link: "/products/ads-library" },
    { title: "Competitor Tracking", desc: "Monitor rival strategies and performance in real-time.", icon: Target, link: "/products/competitor-tracking" },
    { title: "Sector Intelligence", desc: "Deep insights into specific market sectors in Sudan.", icon: PieChart, link: "/products/sector-intelligence" },
    { title: "Content Intelligence", desc: "Discover viral trends and content ideas.", icon: BarChart2, link: "/products/content-intelligence" },
    { title: "Influencers", desc: "Connect with the most impactful creators.", icon: Users, link: "/products/influencers" },
    { title: "Price Monitor", desc: "Track product prices across e-commerce platforms.", icon: Tag, link: "/products/price-monitor" },
    { title: "Brand Health", desc: "Measure sentiment and share of voice.", icon: Shield, link: "/products/brand-health" },
    { title: "Reports Center", desc: "Customized PDF reports for your stakeholders.", icon: FileText, link: "/products/reports-center" },
  ] : [
    { title: "مكتبة الإعلانات", desc: "استكشف آلاف الإعلانات من أفضل العلامات التجارية السودانية.", icon: Library, link: "/products/ads-library" },
    { title: "تتبع المنافسين", desc: "راقب استراتيجيات المنافسين وأدائهم في الوقت الفعلي.", icon: Target, link: "/products/competitor-tracking" },
    { title: "ذكاء القطاعات", desc: "رؤى عميقة في قطاعات السوق المحددة في السودان.", icon: PieChart, link: "/products/sector-intelligence" },
    { title: "ذكاء المحتوى", desc: "اكتشف الترندات الفيروسية وأفكار المحتوى.", icon: BarChart2, link: "/products/content-intelligence" },
    { title: "المؤثرين", desc: "تواصل مع أكثر المبدعين تأثيراً.", icon: Users, link: "/products/influencers" },
    { title: "مراقب الأسعار", desc: "تتبع أسعار المنتجات عبر منصات التجارة الإلكترونية.", icon: Tag, link: "/products/price-monitor" },
    { title: "صحة العلامة", desc: "قس المشاعر وحصة الصوت لعلامتك التجارية.", icon: Shield, link: "/products/brand-health" },
    { title: "مركز التقارير", desc: "تقارير PDF مخصصة لأصحاب المصلحة.", icon: FileText, link: "/products/reports-center" },
  ];

  return (
    <>
      <Helmet>
        <title>{language === 'en' ? 'Our Products' : 'منتجاتنا'} - Markeet Scope</title>
      </Helmet>

      <div className="min-h-screen bg-[#071421] py-32 font-arabic">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-20">
             <motion.h1 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-4xl lg:text-5xl font-bold text-white mb-6"
             >
               {language === 'en' ? 'Comprehensive Intelligence Suite' : 'مجموعة الذكاء الشاملة'}
             </motion.h1>
             <motion.p 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="text-xl text-gray-400 max-w-2xl mx-auto"
             >
               {language === 'en' ? 'Everything you need to master the Sudanese market.' : 'كل ما تحتاجه للسيطرة على السوق السوداني.'}
             </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <ProductCard key={idx} {...product} delay={idx * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductsOverview;
