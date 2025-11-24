
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { PieChart, Globe, BarChart3, Users, Map, TrendingDown } from 'lucide-react';

const SectorIntelligence = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Sector Intelligence",
    desc: "Deep dive into specific market sectors in Sudan. From Telecom to FMCG, get granular data on market size, trends, and consumer behavior.",
    features: [
      { title: "Market Size", description: "Estimate total addressable market in Sudan.", icon: PieChart },
      { title: "Regional Heatmaps", description: "See where demand is highest geographically.", icon: Map },
      { title: "Consumer Demographics", description: "Age, gender, and interest breakdowns.", icon: Users },
      { title: "Industry Trends", description: "Spot emerging trends before they go mainstream.", icon: BarChart3 },
      { title: "Digital Penetration", description: "Understand internet usage within the sector.", icon: Globe },
      { title: "Spending Power", description: "Analyze economic shifts affecting the sector.", icon: TrendingDown }
    ],
    useCases: [
      { title: "New Market Entry", desc: "Validate your business case with hard data before launching." },
      { title: "Product Development", desc: "Build features that match current consumer demands." },
      { title: "Investment Decisions", desc: "Data-backed reports for stakeholders and investors." }
    ]
  } : {
    title: "ذكاء القطاعات",
    desc: "غوص عميق في قطاعات السوق المحددة في السودان. من الاتصالات إلى السلع الاستهلاكية، احصل على بيانات دقيقة حول حجم السوق والاتجاهات وسلوك المستهلك.",
    features: [
      { title: "حجم السوق", description: "تقدير إجمالي السوق المتاح في السودان.", icon: PieChart },
      { title: "خرائط حرارية", description: "شاهد أين يتركز الطلب جغرافياً.", icon: Map },
      { title: "ديموغرافيا المستهلك", description: "توزيعات العمر والجنس والاهتمامات.", icon: Users },
      { title: "اتجاهات الصناعة", description: "اكتشف الاتجاهات الناشئة قبل انتشارها.", icon: BarChart3 },
      { title: "الاختراق الرقمي", description: "افهم استخدام الإنترنت داخل القطاع.", icon: Globe },
      { title: "القوة الشرائية", description: "حلل التحولات الاقتصادية المؤثرة على القطاع.", icon: TrendingDown }
    ],
    useCases: [
      { title: "دخول سوق جديد", desc: "تحقق من دراسة الجدوى ببيانات قوية قبل الإطلاق." },
      { title: "تطوير المنتجات", desc: "ابنِ ميزات تتطابق مع طلبات المستهلكين الحالية." },
      { title: "قرارات الاستثمار", desc: "تقارير مدعومة بالبيانات لأصحاب المصلحة والمستثمرين." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default SectorIntelligence;
