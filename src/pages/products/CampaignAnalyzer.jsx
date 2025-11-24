
import React from 'react';
import ProductPageLayout from '@/components/ProductPageLayout';
import { useLanguage } from '@/contexts/LanguageContext';

const CampaignAnalyzer = () => {
  const { language } = useLanguage();
  const content = language === 'en' ? {
    title: "Campaign Analyzer",
    description: "Measure the effectiveness of your campaigns against industry benchmarks. Optimize spend and ROI.",
    features: ["ROI Calculator", "Performance Benchmarking", "Audience Sentiment", "Spend Efficiency"],
    cta1: "Analyze Now",
    cta2: "Demo",
    keyword: "Marketing campaign analysis charts"
  } : {
    title: "تحليل الحملات",
    description: "قس فعالية حملاتك مقابل معايير الصناعة. حسن الإنفاق وعائد الاستثمار.",
    features: ["حاسبة العائد على الاستثمار", "قياس الأداء", "مقياس مشاعر الجمهور", "كفاءة الإنفاق"],
    cta1: "حلل الآن",
    cta2: "عرض توضيحي",
    keyword: "Marketing campaign analysis charts"
  };

  return <ProductPageLayout title={content.title} description={content.description} features={content.features} ctaPrimary={content.cta1} ctaSecondary={content.cta2} imageKeyword={content.keyword} />;
};
export default CampaignAnalyzer;
