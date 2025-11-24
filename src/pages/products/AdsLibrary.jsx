
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, Filter, Image, Clock, Eye, Share2 } from 'lucide-react';

const AdsLibrary = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Sudan Ads Library",
    desc: "The largest searchable archive of digital advertisements in Sudan. Uncover competitors' creatives, copy, and strategies across Facebook, Instagram, and TikTok.",
    features: [
      { title: "Advanced Search", description: "Filter by brand, keyword, industry, or platform.", icon: Search },
      { title: "Creative Insights", description: "Analyze image and video formats that drive engagement.", icon: Image },
      { title: "Historical Data", description: "Access ad history going back 12+ months.", icon: Clock },
      { title: "Competitor Watch", description: "Get alerted when competitors launch new ads.", icon: Eye },
      { title: "Export & Share", description: "Download creatives and share with your team.", icon: Share2 },
      { title: "Smart Filters", description: "Filter by engagement level and ad status.", icon: Filter }
    ],
    useCases: [
      { title: "Campaign Benchmarking", desc: "Compare your upcoming campaign visuals with market standards." },
      { title: "Competitor Analysis", desc: "See exactly what offers and messaging your rivals are running." },
      { title: "Creative Inspiration", desc: "Overcome creative block by browsing top-performing ads in your niche." }
    ]
  } : {
    title: "مكتبة الإعلانات السودانية",
    desc: "أكبر أرشيف قابل للبحث للإعلانات الرقمية في السودان. اكتشف إبداعات المنافسين ونصوصهم واستراتيجياتهم عبر فيسبوك وإنستغرام وتيك توك.",
    features: [
      { title: "بحث متقدم", description: "فلتر حسب العلامة التجارية، الكلمة المفتاحية، الصناعة، أو المنصة.", icon: Search },
      { title: "رؤى إبداعية", description: "حلل تنسيقات الصور والفيديو التي تحقق أعلى تفاعل.", icon: Image },
      { title: "بيانات تاريخية", description: "وصول لسجل الإعلانات لأكثر من 12 شهراً.", icon: Clock },
      { title: "مراقبة المنافسين", description: "تنبيهات عند إطلاق المنافسين لإعلانات جديدة.", icon: Eye },
      { title: "تصدير ومشاركة", description: "حمل الإبداعات وشاركها مع فريقك.", icon: Share2 },
      { title: "فلاتر ذكية", description: "فلتر حسب مستوى التفاعل وحالة الإعلان.", icon: Filter }
    ],
    useCases: [
      { title: "قياس الحملات", desc: "قارن مرئيات حملتك القادمة بمعايير السوق." },
      { title: "تحليل المنافسين", desc: "شاهد بالضبط العروض والرسائل التي يقدمها منافسوك." },
      { title: "إلهام إبداعي", desc: "تغلب على الجمود الإبداعي بتصفح أفضل الإعلانات أداءً في مجالك." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default AdsLibrary;
