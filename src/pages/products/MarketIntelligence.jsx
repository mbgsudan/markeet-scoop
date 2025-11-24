
import React from 'react';
import ProductPageLayout from '@/components/ProductPageLayout';
import { useLanguage } from '@/contexts/LanguageContext';

const MarketIntelligence = () => {
  const { language } = useLanguage();
  const content = language === 'en' ? {
    title: "Market Intelligence",
    description: "Deep dive into sector performance. Understand market share, consumer behavior, and emerging trends in Sudan.",
    features: ["Sector-wide Performance Metrics", "Consumer Behavior Insights", "Market Share Analysis", "Seasonal Trend Spotting"],
    cta1: "Explore Markets",
    cta2: "Contact Sales",
    keyword: "Market research charts data"
  } : {
    title: "ذكاء السوق",
    description: "غوص عميق في أداء القطاع. افهم حصة السوق وسلوك المستهلك والاتجاهات الناشئة في السودان.",
    features: ["مقاييس أداء على مستوى القطاع", "رؤى سلوك المستهلك", "تحليل حصة السوق", "اكتشاف الاتجاهات الموسمية"],
    cta1: "استكشف الأسواق",
    cta2: "تواصل مع المبيعات",
    keyword: "Market research charts data"
  };

  return <ProductPageLayout title={content.title} description={content.description} features={content.features} ctaPrimary={content.cta1} ctaSecondary={content.cta2} imageKeyword={content.keyword} />;
};
export default MarketIntelligence;
