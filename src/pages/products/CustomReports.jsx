
import React from 'react';
import ProductTemplate from '@/components/ProductTemplate';
import { useLanguage } from '@/contexts/LanguageContext';
import { FileText, Download, PieChart, Calendar, Mail, Settings } from 'lucide-react';

const ReportsCenter = () => {
  const { language } = useLanguage();
  
  const content = language === 'en' ? {
    title: "Reports Center",
    desc: "Turn raw data into boardroom-ready presentations. Create custom PDF and Excel reports covering any metric, sector, or competitor in Sudan.",
    features: [
      { title: "Custom Templates", description: "Design reports with your branding.", icon: FileText },
      { title: "Auto-Scheduling", description: "Weekly/Monthly reports to inbox.", icon: Calendar },
      { title: "Excel Export", description: "Raw data for deep analysis.", icon: Download },
      { title: "Visual Insights", description: "Beautiful, easy-to-read charts.", icon: PieChart },
      { title: "White Label", description: "Remove our branding for clients.", icon: Settings },
      { title: "Direct Email", description: "Send to stakeholders automatically.", icon: Mail }
    ],
    useCases: [
      { title: "Client Reporting", desc: "Save hours on monthly reporting for agency clients." },
      { title: "Internal Reviews", desc: "Prepare for quarterly business reviews in minutes." },
      { title: "Investor Updates", desc: "Professional data presentation for stakeholders." }
    ]
  } : {
    title: "مركز التقارير",
    desc: "حول البيانات الخام إلى عروض جاهزة للاجتماعات. أنشئ تقارير PDF و Excel مخصصة تغطي أي مقياس أو قطاع أو منافس في السودان.",
    features: [
      { title: "قوالب مخصصة", description: "صمم تقارير بعلامتك التجارية.", icon: FileText },
      { title: "جدولة تلقائية", description: "تقارير أسبوعية/شهرية للبريد.", icon: Calendar },
      { title: "تصدير Excel", description: "بيانات خام للتحليل العميق.", icon: Download },
      { title: "رؤى مرئية", description: "رسوم بيانية جميلة وسهلة القراءة.", icon: PieChart },
      { title: "White Label", description: "إزالة علامتنا التجارية للعملاء.", icon: Settings },
      { title: "بريد مباشر", description: "إرسال لأصحاب المصلحة تلقائياً.", icon: Mail }
    ],
    useCases: [
      { title: "تقارير العملاء", desc: "وفر ساعات في التقارير الشهرية لعملاء الوكالة." },
      { title: "المراجعات الداخلية", desc: "استعد لمراجعات الأعمال الربع سنوية في دقائق." },
      { title: "تحديثات المستثمرين", desc: "عرض بيانات احترافي لأصحاب المصلحة." }
    ]
  };

  return <ProductTemplate title={content.title} description={content.desc} features={content.features} useCases={content.useCases} />;
};

export default ReportsCenter;
