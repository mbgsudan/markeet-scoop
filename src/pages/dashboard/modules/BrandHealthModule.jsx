
import React from 'react';
import DashboardModule from '@/components/Dashboard/DashboardModule';
import { Shield, Activity, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const BrandHealthModule = () => {
  const { language } = useLanguage();

  const data = {
    title: language === 'en' ? "Brand Health" : "صحة العلامة",
    description: language === 'en' ? "Measure sentiment and share of voice." : "قس المشاعر وحصة الصوت لعلامتك التجارية.",
    icon: Shield,
    color: "#3B82F6", // Blue
    kpiData: [
      { label: language === 'en' ? "Health Score" : "درجة الصحة", value: "94/100", change: "+2.4", trend: "up" },
      { label: language === 'en' ? "Positive Sentiment" : "مشاعر إيجابية", value: "78%", change: "+5%", trend: "up" },
      { label: language === 'en' ? "Negative Sentiment" : "مشاعر سلبية", value: "4%", change: "-1%", trend: "up" }, // 'up' here means improvement (less negative)
      { label: language === 'en' ? "Mentions" : "الإشارات", value: "12.4K", change: "+15%", trend: "up" }
    ],
    chartData: {
      title: language === 'en' ? "Sentiment Trend" : "اتجاه المشاعر",
      type: "line",
      data: [
        { label: 'Jan', value: 70 },
        { label: 'Feb', value: 72 },
        { label: 'Mar', value: 68 },
        { label: 'Apr', value: 75 },
        { label: 'May', value: 80 },
        { label: 'Jun', value: 94 }
      ]
    },
    actions: {
      main: language === 'en' ? "Run Analysis" : "تشغيل التحليل",
      list: [
        { label: language === 'en' ? "Crisis Alerts" : "تنبيهات الأزمات", icon: Activity },
        { label: language === 'en' ? "Positive Feed" : "تغذية إيجابية", icon: ThumbsUp },
        { label: language === 'en' ? "Negative Feed" : "تغذية سلبية", icon: ThumbsDown },
      ]
    },
    recentUpdates: [
      { title: "Sentiment reached all-time high", time: "Today" },
      { title: "Viral positive mention detected", time: "Yesterday" },
      { title: "Monthly Health Report ready", time: "2 days ago" },
    ]
  };

  return <DashboardModule {...data} />;
};

export default BrandHealthModule;
