
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserCheck, Users, Star, DollarSign, ShieldCheck, Briefcase } from 'lucide-react';

const Influencers = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Influencer Discovery",
    desc: "Connect with the right voices. Access a vetted database of Sudanese influencers with detailed metrics on audience authenticity, engagement, and past performance.",
    features: [
      { title: "Authenticity Check", description: "Detect fake followers and engagement bots.", icon: ShieldCheck },
      { title: "Audience Demographics", description: "Know exactly who follows them.", icon: Users },
      { title: "Performance History", description: "Avg views and engagement per post.", icon: Star },
      { title: "Cost Estimation", description: "Estimated price range for collaborations.", icon: DollarSign },
      { title: "Niche Filtering", description: "Tech, Beauty, Food, Lifestyle, etc.", icon: UserCheck },
      { title: "Campaign Tools", description: "Manage outreach and contracts.", icon: Briefcase }
    ],
    useCases: [
      { title: "Brand Ambassadors", desc: "Find long-term partners who align with your values." },
      { title: "Micro-Influencer Campaigns", desc: "Scale reach with cost-effective niche creators." },
      { title: "ROI Measurement", desc: "Track the actual impact of your influencer spend." }
    ]
  } : {
    title: "اكتشاف المؤثرين",
    desc: "تواصل مع الأصوات الصحيحة. ادخل إلى قاعدة بيانات مدققة للمؤثرين السودانيين مع مقاييس مفصلة عن مصداقية الجمهور، التفاعل، والأداء السابق.",
    features: [
      { title: "فحص المصداقية", description: "كشف المتابعين الوهميين وروبوتات التفاعل.", icon: ShieldCheck },
      { title: "ديموغرافيا الجمهور", description: "اعرف بالضبط من يتابعهم.", icon: Users },
      { title: "سجل الأداء", description: "متوسط المشاهدات والتفاعل لكل منشور.", icon: Star },
      { title: "تقدير التكلفة", description: "نطاق السعر المقدر للتعاون.", icon: DollarSign },
      { title: "فلترة التخصص", description: "تقنية، تجميل، طعام، نمط حياة، إلخ.", icon: UserCheck },
      { title: "أدوات الحملة", description: "إدارة التواصل والعقود.", icon: Briefcase }
    ],
    useCases: [
      { title: "سفراء العلامة", desc: "اعثر على شركاء طويلي الأمد يتماشون مع قيمك." },
      { title: "حملات المؤثرين الصغار", desc: "وسع الوصول مع مبدعين متخصصين بتكلفة فعالة." },
      { title: "قياس العائد", desc: "تتبع التأثير الفعلي لإنفاقك على المؤثرين." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default Influencers;
