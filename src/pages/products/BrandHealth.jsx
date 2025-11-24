
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, MessageSquare, ThumbsDown, BarChart, ShieldAlert, Activity } from 'lucide-react';

const BrandHealth = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Brand Health",
    desc: "Quantify your reputation. Use advanced sentiment analysis to understand how the Sudanese market feels about your brand, products, and campaigns.",
    features: [
      { title: "Sentiment Analysis", description: "Positive vs Negative mentions ratio.", icon: Heart },
      { title: "Share of Voice", description: "Your brand volume vs competitors.", icon: MessageSquare },
      { title: "Crisis Detection", description: "Alerts for sudden negative spikes.", icon: ShieldAlert },
      { title: "Brand Loyalty", description: "Track repeat engagement metrics.", icon: Activity },
      { title: "Complaint Tracking", description: "Identify common customer pain points.", icon: ThumbsDown },
      { title: "Reputation Score", description: "One simple score to track health.", icon: BarChart }
    ],
    useCases: [
      { title: "PR Management", desc: "Get ahead of bad press before it spreads." },
      { title: "Campaign Feedback", desc: "Understand real emotional reactions to ads." },
      { title: "Customer Service", desc: "Identify systemic issues causing dissatisfaction." }
    ]
  } : {
    title: "صحة العلامة التجارية",
    desc: "قم بقياس سمعتك. استخدم تحليل المشاعر المتقدم لفهم شعور السوق السوداني تجاه علامتك التجارية ومنتجاتك وحملاتك.",
    features: [
      { title: "تحليل المشاعر", description: "نسبة الإشارات الإيجابية مقابل السلبية.", icon: Heart },
      { title: "حصة الصوت", description: "حجم علامتك التجارية مقابل المنافسين.", icon: MessageSquare },
      { title: "كشف الأزمات", description: "تنبيهات للارتفاعات السلبية المفاجئة.", icon: ShieldAlert },
      { title: "ولاء العلامة", description: "تتبع مقاييس التفاعل المتكرر.", icon: Activity },
      { title: "تتبع الشكاوى", description: "تحديد نقاط ألم العملاء الشائعة.", icon: ThumbsDown },
      { title: "درجة السمعة", description: "درجة واحدة بسيطة لتتبع الصحة.", icon: BarChart }
    ],
    useCases: [
      { title: "إدارة العلاقات العامة", desc: "اسبق الأخبار السيئة قبل انتشارها." },
      { title: "تغذية راجعة للحملات", desc: "افهم ردود الفعل العاطفية الحقيقية للإعلانات." },
      { title: "خدمة العملاء", desc: "حدد المشاكل النظامية التي تسبب عدم الرضا." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default BrandHealth;
