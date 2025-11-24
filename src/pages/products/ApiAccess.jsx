
import React from 'react';
import ProductPageLayout from '@/components/ProductPageLayout';
import { useLanguage } from '@/contexts/LanguageContext';

const ApiAccess = () => {
  const { language } = useLanguage();
  const content = language === 'en' ? {
    title: "API Access",
    description: "Integrate Markeet Scope's data directly into your internal dashboards and applications.",
    features: ["RESTful API Endpoints", "High-Volume Data Access", "Real-time Webhooks", "Comprehensive Documentation"],
    cta1: "Get API Key",
    cta2: "Read Docs",
    keyword: "Coding programming api code"
  } : {
    title: "الوصول إلى API",
    description: "دمج بيانات ماركيت سكوب مباشرة في لوحات المعلومات والتطبيقات الداخلية الخاصة بك.",
    features: ["نقاط نهاية RESTful API", "الوصول إلى بيانات كبيرة الحجم", "Webhooks في الوقت الفعلي", "وثائق شاملة"],
    cta1: "احصل على مفتاح API",
    cta2: "اقرأ الوثائق",
    keyword: "Coding programming api code"
  };

  return <ProductPageLayout title={content.title} description={content.description} features={content.features} ctaPrimary={content.cta1} ctaSecondary={content.cta2} imageKeyword={content.keyword} />;
};
export default ApiAccess;
