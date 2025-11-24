
import React from 'react';
import DashboardModule from '@/components/Dashboard/DashboardModule';
import { BarChart2, Hash, Lightbulb, Share2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const ContentIntelligenceModule = () => {
  const { language } = useLanguage();

  const data = {
    title: language === 'en' ? "Content Intelligence" : "ذكاء المحتوى",
    description: language === 'en' ? "Discover viral trends and high-performing content ideas." : "اكتشف الترندات الفيروسية وأفكار المحتوى عالية الأداء.",
    icon: BarChart2,
    color: "#EC4899", // Pink
    kpiData: [
      { label: language === 'en' ? "Viral Topics" : "مواضيع فيروسية", value: "24", change: "+5", trend: "up" },
      { label: language === 'en' ? "Avg Reach" : "متوسط الوصول", value: "125K", change: "+15%", trend: "up" },
      { label: language === 'en' ? "Trending Hashtags" : "هاشتاجات رائجة", value: "8", change: "-2", trend: "down" },
      { label: language === 'en' ? "Content Score" : "نقاط المحتوى", value: "88/100", change: "+4", trend: "up" }
    ],
    chartData: {
      title: language === 'en' ? "Trend Activity" : "نشاط الترند",
      type: "line",
      data: [
        { label: '6am', value: 20 },
        { label: '9am', value: 45 },
        { label: '12pm', value: 80 },
        { label: '3pm', value: 75 },
        { label: '6pm', value: 95 },
        { label: '9pm', value: 60 }
      ]
    },
    actions: {
      main: language === 'en' ? "Find Ideas" : "ابحث عن أفكار",
      list: [
        { label: language === 'en' ? "Hashtag Analysis" : "تحليل الهاشتاج", icon: Hash },
        { label: language === 'en' ? "Generate Topics" : "توليد مواضيع", icon: Lightbulb },
        { label: language === 'en' ? "Social Listening" : "الاستماع الاجتماعي", icon: Share2 },
      ]
    },
    recentUpdates: [
      { title: "#SudanTech trending now", time: "15 mins ago" },
      { title: "New viral audio on TikTok", time: "1 hour ago" },
      { title: "Ramadan content ideas generated", time: "1 day ago" },
    ]
  };

  return <DashboardModule {...data} />;
};

export default ContentIntelligenceModule;
