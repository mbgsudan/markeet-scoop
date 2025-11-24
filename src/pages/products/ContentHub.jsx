
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Lightbulb, Hash, Video, Share, ThumbsUp, MessageCircle, TrendingUp } from 'lucide-react';

const ContentHub = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Content Intelligence",
    desc: "Never run out of ideas. Discover viral topics, trending hashtags, and high-performing content formats specifically for the Sudanese audience.",
    features: [
      { title: "Viral Radar", description: "Detect rising trends in Sudan instantly.", icon: TrendingUp },
      { title: "Hashtag Analytics", description: "Best hashtags for reach and engagement.", icon: Hash },
      { title: "Format Analysis", description: "Reels vs Posts vs Carousel performance.", icon: Video },
      { title: "Idea Generator", description: "AI-powered content prompts.", icon: Lightbulb },
      { title: "Engagement Driver", description: "Topics that spark comments and shares.", icon: MessageCircle },
      { title: "Sentiment Check", description: "Ensure topics are safe for your brand.", icon: ThumbsUp }
    ],
    useCases: [
      { title: "Content Calendar", desc: "Fill your monthly plan with data-backed topics." },
      { title: "Newsjacking", desc: "Ride the wave of trending local events safely." },
      { title: "Format Optimization", desc: "Stop wasting time on content types that don't convert." }
    ]
  } : {
    title: "ذكاء المحتوى",
    desc: "لا تنفد أفكارك أبداً. اكتشف المواضيع الفيروسية، الهاشتاجات الرائجة، وتنسيقات المحتوى عالية الأداء المخصصة للجمهور السوداني.",
    features: [
      { title: "رادار الفيروسية", description: "اكتشف الترندات الصاعدة في السودان فوراً.", icon: TrendingUp },
      { title: "تحليلات الهاشتاج", description: "أفضل الهاشتاجات للوصول والتفاعل.", icon: Hash },
      { title: "تحليل التنسيق", description: "أداء الريلز مقابل المنشورات مقابل الكاروسيل.", icon: Video },
      { title: "مولد الأفكار", description: "مواضيع مقترحة بالذكاء الاصطناعي.", icon: Lightbulb },
      { title: "محرك التفاعل", description: "مواضيع تشعل التعليقات والمشاركات.", icon: MessageCircle },
      { title: "فحص المشاعر", description: "تأكد من سلامة المواضيع لعلامتك التجارية.", icon: ThumbsUp }
    ],
    useCases: [
      { title: "تقويم المحتوى", desc: "املأ خطتك الشهرية بمواضيع مدعومة بالبيانات." },
      { title: "استغلال الترند", desc: "ركوب موجة الأحداث المحلية الرائجة بأمان." },
      { title: "تحسين التنسيق", desc: "توقف عن إضاعة الوقت في أنواع محتوى لا تحقق نتائج." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default ContentHub;
