
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Tag, TrendingDown, ShoppingCart, BellRing, Percent, History } from 'lucide-react';

const PriceMonitor = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Price Monitor",
    desc: "Track product pricing across Sudanese e-commerce platforms and marketplaces. Get alerted to price changes, discounts, and stock availability instantly.",
    features: [
      { title: "Cross-Platform Tracking", description: "Monitor prices on multiple sites.", icon: ShoppingCart },
      { title: "Price Change Alerts", description: "Instant notification when prices drop.", icon: BellRing },
      { title: "Discount Detection", description: "Spot competitor promo campaigns.", icon: Percent },
      { title: "History Graph", description: "Visualize price trends over time.", icon: History },
      { title: "Stock Status", description: "Know when products go out of stock.", icon: Tag },
      { title: "Lowest Price Insights", description: "Identify the best market price.", icon: TrendingDown }
    ],
    useCases: [
      { title: "Dynamic Pricing", desc: "Adjust your prices automatically to beat competitors." },
      { title: "Market Positioning", desc: "Ensure you aren't overpriced or underpriced." },
      { title: "Promotion Planning", desc: "Time your discounts when competitors are full price." }
    ]
  } : {
    title: "مراقب الأسعار",
    desc: "تتبع أسعار المنتجات عبر منصات التجارة الإلكترونية والأسواق السودانية. احصل على تنبيهات بتغيرات الأسعار، الخصومات، وتوفر المخزون فوراً.",
    features: [
      { title: "تتبع عبر المنصات", description: "راقب الأسعار في مواقع متعددة.", icon: ShoppingCart },
      { title: "تنبيهات تغيير السعر", description: "إشعار فوري عند انخفاض الأسعار.", icon: BellRing },
      { title: "كشف الخصومات", description: "رصد حملات المنافسين الترويجية.", icon: Percent },
      { title: "رسم بياني تاريخي", description: "تخيل اتجاهات الأسعار عبر الزمن.", icon: History },
      { title: "حالة المخزون", description: "اعرف متى ينفد المخزون.", icon: Tag },
      { title: "رؤى أقل سعر", description: "حدد أفضل سعر في السوق.", icon: TrendingDown }
    ],
    useCases: [
      { title: "التسعير الديناميكي", desc: "عدل أسعارك تلقائياً للتغلب على المنافسين." },
      { title: "التموضع السوقي", desc: "تأكد من أنك لست مبالغاً في السعر أو رخيصاً جداً." },
      { title: "تخطيط العروض", desc: "وقت خصوماتك عندما يكون المنافسون بالسعر الكامل." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default PriceMonitor;
