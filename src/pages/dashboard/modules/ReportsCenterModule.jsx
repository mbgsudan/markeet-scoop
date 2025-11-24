
import React from 'react';
import DashboardModule from '@/components/Dashboard/DashboardModule';
import { FileText, Calendar, Mail, Settings } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ReportsCenterModule = () => {
  const { language } = useLanguage();

  const data = {
    title: language === 'en' ? "Reports Center" : "مركز التقارير",
    description: language === 'en' ? "Generate and schedule custom PDF reports." : "أنشئ وجدول تقارير PDF مخصصة.",
    icon: FileText,
    color: "#64748B", // Slate
    kpiData: [
      { label: language === 'en' ? "Total Reports" : "إجمالي التقارير", value: "86", change: "+4", trend: "up" },
      { label: language === 'en' ? "Scheduled" : "مجدولة", value: "12", change: "0", trend: "neutral" },
      { label: language === 'en' ? "Downloaded" : "تم تحميلها", value: "342", change: "+15", trend: "up" },
      { label: language === 'en' ? "Templates" : "القوالب", value: "8", change: "+1", trend: "up" }
    ],
    chartData: {
      title: language === 'en' ? "Reports Generated" : "التقارير المنشأة",
      type: "bar",
      data: [
        { label: 'Jan', value: 10 },
        { label: 'Feb', value: 12 },
        { label: 'Mar', value: 15 },
        { label: 'Apr', value: 14 },
        { label: 'May', value: 18 },
        { label: 'Jun', value: 25 }
      ]
    },
    actions: {
      main: language === 'en' ? "Create Report" : "إنشاء تقرير",
      list: [
        { label: language === 'en' ? "Scheduled Reports" : "تقارير مجدولة", icon: Calendar },
        { label: language === 'en' ? "Email Settings" : "إعدادات البريد", icon: Mail },
        { label: language === 'en' ? "White Label" : "تخصيص العلامة", icon: Settings },
      ]
    },
    recentUpdates: [
      { title: "Monthly Performance Report generated", time: "1 hour ago" },
      { title: "Weekly Competitor Summary sent", time: "Yesterday" },
      { title: "New 'Q3 Review' template added", time: "3 days ago" },
    ]
  };

  return <DashboardModule {...data} />;
};

export default ReportsCenterModule;
