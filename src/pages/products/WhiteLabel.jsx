
import React from 'react';
import ProductPageLayout from '@/components/ProductPageLayout';
import { useLanguage } from '@/contexts/LanguageContext';

const WhiteLabel = () => {
  const { language } = useLanguage();
  const content = language === 'en' ? {
    title: "White Label Solutions",
    description: "Offer our powerful analytics under your own brand. Perfect for agencies and large enterprises.",
    features: ["Custom Branding & Domain", "Client Portals", "Automated Client Reporting", "Admin Management"],
    cta1: "Get Started",
    cta2: "Contact Sales",
    keyword: "White label software branding"
  } : {
    title: "الحلول المخصصة (White Label)",
    description: "قدم تحليلاتنا القوية تحت علامتك التجارية الخاصة. مثالية للوكالات والشركات الكبيرة.",
    features: ["علامة تجارية ونطاق مخصص", "بوابات العملاء", "تقارير العملاء الآلية", "إدارة المسؤول"],
    cta1: "ابدأ الآن",
    cta2: "تواصل مع المبيعات",
    keyword: "White label software branding"
  };

  return <ProductPageLayout title={content.title} description={content.description} features={content.features} ctaPrimary={content.cta1} ctaSecondary={content.cta2} imageKeyword={content.keyword} />;
};
export default WhiteLabel;
